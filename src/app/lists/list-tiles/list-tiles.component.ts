import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LucidePlus, LucideTrash2 } from '@lucide/angular';
import { ListsService } from 'src/core/_service/lists.service';
import { List } from 'src/core/interface/list';
import { ListTile } from 'src/core/interface/list-tile';
import {
  draftVersion,
  parseDraft,
  readDraft,
} from 'src/core/offline/list-draft.storage';
import { OutboxService } from 'src/core/offline/outbox.service';
import { PendingService } from 'src/core/offline/pending.service';
import { confirmAction } from '../../shared/confirm-dialog/confirm-dialog.component';
import { LoadErrorComponent } from '../../shared/load-error/load-error.component';
import { openDiscardDialog } from '../../shared/open-discard-dialog';
import { defaultListName } from '../default-list-name';
import { applyChanges, hasChanges } from '../edit-list/list-changes';
import { newestFirst } from '../newest-first';

/** All lists with their progress. On a computer always next to other screens. */
@Component({
  selector: 'app-list-tiles',
  templateUrl: './list-tiles.component.html',
  styleUrls: ['./list-tiles.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    RouterLinkActive,
    LoadErrorComponent,
    LucidePlus,
    LucideTrash2,
  ],
})
export class ListTilesComponent {
  private listsService = inject(ListsService);
  private outbox = inject(OutboxService);
  private pending = inject(PendingService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private injector = inject(Injector);
  private nameInput = viewChild<ElementRef<HTMLInputElement>>('nameInput');

  /** No answer from the server; important only without a copy on the device. */
  failed = signal<boolean>(false);
  loaded = computed<boolean>(() => !!this.listsService.lists());
  tiles = computed<ListTile[]>(() => {
    draftVersion();
    return newestFirst(this.listsService.lists() ?? []).map((list) =>
      this.toTile(list),
    );
  });

  naming = signal<boolean>(false);
  saving = signal<boolean>(false);
  error = signal<string>('');
  defaultName = computed<string>(() =>
    defaultListName((this.listsService.lists() ?? []).map(({ name }) => name)),
  );

  constructor() {
    this.listsService.fetchLists().subscribe({
      error: () => this.failed.set(true),
    });
  }

  /** With changes made here, also the ones not sent yet. */
  private toTile({ _id, name, products }: List): ListTile {
    const changes = parseDraft(readDraft(_id));
    const visible = applyChanges(products, changes).filter(
      ({ amountToBuy }) => amountToBuy > 0,
    );
    const bought = visible.filter(({ active }) => !active).length;
    const isNew = this.outbox.pendingIds().has(_id);
    return {
      _id,
      name,
      isNew,
      percent: visible.length ? (100 * bought) / visible.length : 0,
      info: !visible.length
        ? 'Pusta'
        : bought === visible.length
          ? 'Wszystko kupione'
          : `Kupione ${bought} z ${visible.length}`,
      waiting: isNew
        ? 'Nowa, czeka na wysłanie'
        : hasChanges(changes) && this.pending.stuck()
          ? 'Zmiany czekają na wysłanie'
          : '',
    };
  }

  startNaming(): void {
    this.error.set('');
    this.naming.set(true);
    afterNextRender(() => this.nameInput()?.nativeElement.focus(), {
      injector: this.injector,
    });
  }

  create(typedName: string): void {
    // The answer can take a while and a second tap would add another list.
    if (this.saving()) return;
    this.saving.set(true);
    this.error.set('');
    const name = typedName.trim() || this.defaultName();
    this.listsService.saveList({ name }).subscribe({
      next: ({ _id }) => {
        this.saving.set(false);
        this.naming.set(false);
        this.router.navigate(['/lista-edycja', _id]);
      },
      error: (error) => {
        this.saving.set(false);
        this.error.set(
          error.error === 'list_exist'
            ? 'Lista z taką nazwą już istnieje'
            : 'Ups, coś poszło nie tak. Spróbuj ponownie później.',
        );
      },
    });
  }

  remove({ _id, name, isNew }: ListTile): void {
    if (isNew) {
      openDiscardDialog(this.injector, _id);
      return;
    }
    confirmAction(this.dialog, {
      heading: 'Usunąć listę?',
      name,
      yes: 'Usuń',
      action: () => this.listsService.deleteList(_id),
    }).subscribe(() => {
      // On a computer the deleted list can be the open one.
      if (this.router.url.includes(_id)) this.router.navigate(['/listy']);
    });
  }
}
