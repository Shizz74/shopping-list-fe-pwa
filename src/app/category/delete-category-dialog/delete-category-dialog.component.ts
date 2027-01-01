import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { forkJoin } from 'rxjs';
import { CategoryService } from 'src/core/_service/category.service';
import { ProductService } from 'src/core/_service/product.service';
import { Category } from 'src/core/interface/category';
import { failureMessage } from 'src/core/offline/failure-message';
import { OutboxService } from 'src/core/offline/outbox.service';
import { ModalComponent } from '../../shared/modal/modal.component';
import { CategoryDialogComponent } from '../category-dialog/category-dialog.component';

/** Deletes a category; its products have to be moved to another one first. */
@Component({
  selector: 'app-delete-category-dialog',
  templateUrl: './delete-category-dialog.component.html',
  styleUrls: ['./delete-category-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ModalComponent],
})
export class DeleteCategoryDialogComponent {
  private categoryService = inject(CategoryService);
  private productService = inject(ProductService);
  private outbox = inject(OutboxService);
  private dialog = inject(MatDialog);
  private dialogRef =
    inject<MatDialogRef<DeleteCategoryDialogComponent>>(MatDialogRef);

  category = inject<Pick<Category, '_id' | 'name'>>(MAT_DIALOG_DATA);
  busy = signal<boolean>(false);
  error = signal<string>('');
  /** null until known; nothing can be deleted before that. */
  productCount = signal<number | null>(null);
  targetId = signal<string>('');
  private categories = signal<Category[]>([]);
  /** The server can't move products to a category it doesn't know yet. */
  targets = computed(() =>
    this.categories()
      .filter(
        ({ _id }) =>
          _id !== this.category._id && !this.outbox.pendingIds().has(_id),
      )
      .sort((a, b) => a.name.localeCompare(b.name, 'pl')),
  );
  private target = computed(() =>
    this.targets().find(({ _id }) => _id === this.targetId()),
  );
  canDelete = computed(() => this.productCount() === 0 || !!this.target());

  constructor() {
    this.load();
  }

  private load(): void {
    this.productCount.set(null);
    forkJoin([
      this.productService.fetchProducts(),
      this.categoryService.fetchCategories(),
    ]).subscribe({
      next: ([products, categories]) => {
        this.categories.set(categories);
        this.productCount.set(
          products.filter(
            ({ categoryId }) => categoryId?._id === this.category._id,
          ).length,
        );
      },
      error: (error) =>
        this.error.set(
          failureMessage(error, 'Nie udało się sprawdzić, czy można to usunąć.'),
        ),
    });
  }

  openNewCategory(): void {
    this.dialog
      .open<CategoryDialogComponent, void, Category>(CategoryDialogComponent, {
        width: '400px',
      })
      .afterClosed()
      .subscribe((category) => {
        if (!category) return;
        this.categories.update((categories) => [...categories, category]);
        this.targetId.set(category._id);
        this.error.set(
          this.target()
            ? ''
            : 'Nowa kategoria czeka na wysłanie. Spróbuj później albo wybierz inną.',
        );
      });
  }

  confirm(): void {
    if (this.busy() || !this.canDelete()) return;
    this.busy.set(true);
    this.error.set('');
    this.categoryService
      .deleteCategory(this.category._id, this.target())
      .subscribe({
        next: () => this.dialogRef.close(),
        error: (error) => {
          this.busy.set(false);
          this.error.set(this.message(error));
          // Someone else has changed the data since the dialog was opened.
          if (error.status === 404 || error.status === 409) this.load();
        },
      });
  }

  private message(error: { status?: number; error?: unknown }): string {
    if (error.error === 'category_in_use') {
      return 'W tej kategorii są już produkty. Wybierz, dokąd je przenieść.';
    }
    if (error.error === 'category_not_found') {
      return 'Wybrana kategoria została usunięta. Wybierz inną.';
    }
    return failureMessage(error, 'Nie udało się. Spróbuj ponownie.');
  }
}
