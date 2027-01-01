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
import { map } from 'rxjs/operators';
import { CategoryService } from 'src/core/_service/category.service';
import { ProductService } from 'src/core/_service/product.service';
import { Category } from 'src/core/interface/category';
import { OutboxService } from 'src/core/offline/outbox.service';
import { confirmAction } from '../shared/confirm-dialog/confirm-dialog.component';
import {
  ItemTableComponent,
  TableItem,
} from '../shared/item-table/item-table.component';
import { LoadErrorComponent } from '../shared/load-error/load-error.component';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ItemTableComponent, LoadErrorComponent],
})
export class CategoryComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private outbox = inject(OutboxService);
  private productService = inject(ProductService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  /** null until loaded */
  categories = signal<Category[] | null>(null);
  /** No data from the server and no copy on the device. */
  failed = signal(false);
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
    this.categoryService
      .getAllCategories()
      .subscribe({
        next: (categories) => this.categories.set(categories),
        error: () => this.failed.set(true),
      });
  }

  open({ _id }: TableItem) {
    this.router.navigate(['/kategoria-edycja', _id]);
  }

  remove({ _id, name }: TableItem) {
    confirmAction(this.dialog, {
      heading: 'Usuwanie kategorii',
      question: 'Czy na pewno chcesz usunąć kategorię?',
      name,
      action: () => this.categoryService.deleteCategory(_id),
      warning: this.usageWarning(_id),
    }).subscribe(() =>
      this.categories.update(
        (categories) =>
          categories?.filter((category) => category._id !== _id) ?? null,
      ),
    );
  }

  private usageWarning(categoryId: string) {
    return this.productService.fetchProducts().pipe(
      map((products) => {
        const used = products.filter(
          (product) => product.categoryId?._id === categoryId,
        ).length;
        return used
          ? `Liczba produktów w tej kategorii: ${used}. Zostaną bez kategorii.`
          : '';
      }),
    );
  }
}
