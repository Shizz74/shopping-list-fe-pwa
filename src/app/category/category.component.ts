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
import { CategoryService } from 'src/core/_service/category.service';
import { Category } from 'src/core/interface/category';
import { TableItem } from 'src/core/interface/table-item';
import { OutboxService } from 'src/core/offline/outbox.service';
import { ItemTableComponent } from '../shared/item-table/item-table.component';
import { LoadErrorComponent } from '../shared/load-error/load-error.component';
import { DeleteCategoryDialogComponent } from './delete-category-dialog/delete-category-dialog.component';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ItemTableComponent, LoadErrorComponent],
})
export class CategoryComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private outbox = inject(OutboxService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  /** null until loaded */
  categories = signal<Category[] | null>(null);
  /** No data from the server and no copy on the device. */
  failed = signal<boolean>(false);
  items = computed(() =>
    this.categories()?.map(
      ({ _id, name, color }): TableItem => ({
        _id,
        name,
        color: color ?? null,
        ...(this.outbox.pendingIds().has(_id) && {
          note: 'czeka na wysłanie',
          noOpen: true,
          noDelete: true,
        }),
      }),
    ),
  );

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.failed.set(true),
    });
  }

  open({ _id }: TableItem) {
    this.router.navigate(['/kategoria-edycja', _id]);
  }

  remove({ _id, name }: TableItem) {
    this.dialog
      .open(DeleteCategoryDialogComponent, {
        data: { _id, name },
        width: '400px',
      })
      .afterClosed()
      // A new category may be added there, even if nothing is deleted then.
      .subscribe(() => this.load());
  }
}
