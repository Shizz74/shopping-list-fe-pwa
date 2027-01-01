import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from 'src/core/_service/category.service';
import { Category } from 'src/core/interface/category';
import { NewItem } from 'src/core/offline/outbox.service';
import { ConflictResolver } from '../conflict-dialog/conflict-resolver';
import { ModalComponent } from '../modal/modal.component';

const HEADINGS: Record<NewItem['kind'], string> = {
  category: 'Nie dodawać kategorii?',
  product: 'Nie dodawać produktu?',
  list: 'Nie dodawać listy?',
};

/** Gives up something which is only on this device; closes with true then. */
@Component({
  selector: 'app-discard-dialog',
  templateUrl: './discard-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalComponent],
})
export class DiscardDialogComponent {
  private resolver = inject(ConflictResolver);
  private categories = inject(CategoryService).categories;
  private dialogRef =
    inject<MatDialogRef<DiscardDialogComponent, boolean>>(MatDialogRef);

  entry = inject<NewItem>(MAT_DIALOG_DATA);
  heading = HEADINGS[this.entry.kind];
  productCount = this.resolver.countProducts(this.entry);

  targetId = signal<string>('');
  targets = computed<Category[]>(() =>
    (this.categories() ?? [])
      .filter(({ _id }) => _id !== this.entry.item._id)
      .sort((a, b) => a.name.localeCompare(b.name, 'pl')),
  );
  private target = computed<Category | undefined>(() =>
    this.targets().find(({ _id }) => _id === this.targetId()),
  );
  canDiscard = computed<boolean>(
    () =>
      this.entry.kind !== 'category' || !this.productCount || !!this.target(),
  );

  async discard(): Promise<void> {
    if (!this.canDiscard()) return;
    await this.resolver.discard(this.entry, this.target());
    this.dialogRef.close(true);
  }
}
