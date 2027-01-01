import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  signal,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { Product } from 'src/core/interface/product';
import { ConflictService } from 'src/core/offline/conflict.service';
import { NewItem } from 'src/core/offline/outbox.service';
import { shortUnit } from 'src/core/short-unit';
import { ModalComponent } from '../modal/modal.component';
import { DiscardDialogComponent } from '../discard-dialog/discard-dialog.component';
import { ConflictResolver } from './conflict-resolver';

const TEXTS = {
  category: { added: 'Nowa kategoria', use: 'Użyj istniejącej' },
  product: { added: 'Nowy produkt', use: 'Użyj istniejącego' },
  list: { added: 'Nowa lista', use: 'Dodaj produkty do istniejącej' },
};

/** Closing it changes nothing; the item keeps waiting on the device. */
@Component({
  selector: 'app-conflict-dialog',
  templateUrl: './conflict-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalComponent],
})
export class ConflictDialogComponent {
  private resolver = inject(ConflictResolver);
  private conflicts = inject(ConflictService);
  private dialogRef = inject(MatDialogRef);
  private dialog = inject(MatDialog);

  entry = inject<NewItem>(MAT_DIALOG_DATA);
  texts = TEXTS[this.entry.kind];
  shortUnit = shortUnit;
  isColor = this.entry.conflict === 'color_exist';
  /** Anything else than a taken name or color. */
  isOther = !this.entry.conflict?.endsWith('_exist');
  heading = this.isOther
    ? 'Nie udało się wysłać'
    : this.isColor
      ? 'Kolor jest już zajęty'
      : 'Nazwa jest już zajęta';

  name = signal<string>(this.entry.item.name);
  color = signal<string>(
    this.entry.kind === 'category' ? this.entry.item.color : '',
  );
  busy = signal<boolean>(true);
  failed = signal<boolean>(false);
  private others = signal<NewItem['item'][] | null>(null);

  existing = computed(() =>
    this.others()?.find((other) => this.isTaken(other)),
  );
  existingProduct = computed(() =>
    this.entry.kind === 'product' ? (this.existing() as Product) : null,
  );
  canSave = computed(
    () =>
      !this.busy() &&
      !!this.name().trim() &&
      !!this.others() &&
      !this.others()?.some((other) =>
        this.isColor
          ? 'color' in other && other.color === this.color()
          : other.name === this.name().trim(),
      ),
  );

  constructor() {
    this.load();
  }

  async load(): Promise<void> {
    this.busy.set(true);
    this.failed.set(false);
    try {
      this.others.set(await this.resolver.loadOthers(this.entry));
      // Deleted or renamed in the meantime, so there is nothing to ask about.
      if (!this.existing() && !this.isOther) {
        await this.resolver.retry(this.entry);
        this.dialogRef.close();
      }
    } catch {
      this.failed.set(true);
    }
    this.busy.set(false);
  }

  useExisting(): void {
    const existing = this.existing();
    if (!existing || this.busy()) return;
    this.finish(() => this.resolver.useExisting(this.entry, existing));
  }

  save(): void {
    if (!this.canSave()) return;
    const change = this.isColor
      ? { color: this.color() }
      : { name: this.name().trim() };
    this.conflicts.askAgain(this.entry.item._id);
    this.finish(() => this.resolver.retry(this.entry, change));
  }

  /** The user doesn't want the new item any more. */
  discard(): void {
    this.dialog
      .open<DiscardDialogComponent, NewItem, boolean>(DiscardDialogComponent, {
        data: this.entry,
        width: '400px',
      })
      .afterClosed()
      .subscribe((discarded) => {
        if (discarded) this.dialogRef.close();
      });
  }

  private async finish(action: () => Promise<void>): Promise<void> {
    this.busy.set(true);
    await action();
    this.dialogRef.close();
  }

  private isTaken(other: NewItem['item']): boolean {
    const { item } = this.entry;
    return this.isColor
      ? 'color' in other && 'color' in item && other.color === item.color
      : other.name === item.name;
  }
}

/** Resolves when the dialog is closed. */
export async function openConflictDialog(
  injector: Injector,
  entry: NewItem,
): Promise<void> {
  const dialog = injector.get(MatDialog);
  // Never over another dialog.
  if (dialog.openDialogs.length) await firstValueFrom(dialog.afterAllClosed);
  await firstValueFrom(
    dialog
      .open(ConflictDialogComponent, { data: entry, width: '400px' })
      .afterClosed(),
  );
}
