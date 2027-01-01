import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  model,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink } from '@angular/router';
import { LucidePencil, LucidePlus, LucideTrash2 } from '@lucide/angular';
import { CategoryService } from 'src/core/_service/category.service';
import { ProductService } from 'src/core/_service/product.service';
import { CategoryCount } from 'src/core/interface/category-view';
import { OutboxService } from 'src/core/offline/outbox.service';
import { isWide } from 'src/core/wide-screen';
import { LoadErrorComponent } from '../shared/load-error/load-error.component';
import { openDiscardDialog } from '../shared/open-discard-dialog';
import { StripComponent } from '../shared/strip/strip.component';
import { DeleteCategoryDialogComponent } from './delete-category-dialog/delete-category-dialog.component';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    LoadErrorComponent,
    StripComponent,
    LucidePencil,
    LucidePlus,
    LucideTrash2,
  ],
})
export class CategoryComponent {
  private categoryService = inject(CategoryService);
  private products = inject(ProductService).products;
  private outbox = inject(OutboxService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private injector = inject(Injector);

  /** On a computer a tap picks the category, to show only its products. */
  picked = model<string>('');
  /** No answer from the server; important only without a copy on the device. */
  failed = signal<boolean>(false);
  categories = computed<CategoryCount[]>(() => {
    const counts = new Map<string, number>();
    for (const { categoryId } of this.products() ?? []) {
      const _id = categoryId?._id ?? '';
      counts.set(_id, (counts.get(_id) ?? 0) + 1);
    }
    return (this.categoryService.categories() ?? [])
      .map((category) => ({
        ...category,
        count: counts.get(category._id) ?? 0,
        waiting: this.outbox.pendingIds().has(category._id),
      }))
      .sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  });

  constructor() {
    this.categoryService.fetchCategories().subscribe({
      error: () => this.failed.set(true),
    });
  }

  open({ _id, waiting }: CategoryCount): void {
    if (isWide()) this.picked.set(_id);
    else if (!waiting) this.router.navigate(['/kategoria-edycja', _id]);
  }

  remove({ _id, name, waiting }: CategoryCount): void {
    if (waiting) {
      openDiscardDialog(this.injector, _id);
      return;
    }
    this.dialog
      .open<DeleteCategoryDialogComponent, unknown, boolean>(
        DeleteCategoryDialogComponent,
        { data: { _id, name }, width: '400px' },
      )
      .afterClosed()
      .subscribe((deleted) => {
        if (!deleted) return;
        if (this.picked() === _id) this.picked.set('');
        // On a computer its form can be open.
        if (this.router.url.includes(_id)) this.router.navigate(['/kategorie']);
      });
  }
}
