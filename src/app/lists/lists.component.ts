import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { ListsService } from 'src/core/_service/lists.service';
import { List } from 'src/core/interface/list';
import { TableItem } from 'src/core/interface/table-item';
import { OutboxService } from 'src/core/offline/outbox.service';
import { confirmAction } from '../shared/confirm-dialog/confirm-dialog.component';
import { ItemTableComponent } from '../shared/item-table/item-table.component';
import { LoadErrorComponent } from '../shared/load-error/load-error.component';

@Component({
  selector: 'app-lists',
  templateUrl: './lists.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxSpinnerModule, ItemTableComponent, LoadErrorComponent],
})
export class ListsComponent implements OnInit {
  private listsService = inject(ListsService);
  private outbox = inject(OutboxService);
  private spinner = inject(NgxSpinnerService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  /** null until loaded */
  lists = signal<List[] | null>(null);
  /** No data from the server and no copy on the device. */
  failed = signal<boolean>(false);
  /** Newest first */
  items = computed(() => {
    const lists = this.lists();
    return (
      lists &&
      [...lists]
        .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
        .map(
          ({ _id, name }): TableItem => ({
            _id,
            name,
            ...(this.outbox.pendingIds().has(_id) && {
              note: 'czeka na wysłanie',
              noDelete: true,
            }),
          }),
        )
    );
  });

  ngOnInit(): void {
    this.spinner.show();
    this.listsService.getAllLists().subscribe({
      next: (lists) => {
        this.lists.set(lists);
        this.spinner.hide();
      },
      error: () => {
        this.failed.set(true);
        this.spinner.hide();
      },
    });
  }

  open({ _id }: TableItem) {
    this.router.navigate(['/lista-edycja', _id]);
  }

  remove({ _id, name }: TableItem) {
    confirmAction(this.dialog, {
      heading: 'Usuwanie listy',
      question: 'Czy na pewno chcesz usunąć listę?',
      name,
      action: () => this.listsService.deleteList(_id),
    }).subscribe(() =>
      this.lists.update(
        (lists) => lists?.filter((list) => list._id !== _id) ?? null,
      ),
    );
  }
}
