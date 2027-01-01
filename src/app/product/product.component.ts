import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
  input,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink } from '@angular/router';
import { LucidePlus, LucideTrash2 } from '@lucide/angular';
import { CategoryService } from 'src/core/_service/category.service';
import { ProductService } from 'src/core/_service/product.service';
import { Product, ProductGroup } from 'src/core/interface/product';
import { OutboxService } from 'src/core/offline/outbox.service';
import { shortUnit } from 'src/core/short-unit';
import { confirmAction } from '../shared/confirm-dialog/confirm-dialog.component';
import { favouritesFirst, groupByCategory } from '../shared/group-products';
import { LoadErrorComponent } from '../shared/load-error/load-error.component';
import { openDiscardDialog } from '../shared/open-discard-dialog';
import { SearchFieldComponent } from '../shared/search-field/search-field.component';
import { simplify } from '../shared/simplify';
import { StarComponent } from '../shared/star/star.component';
import { StripComponent } from '../shared/strip/strip.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    LoadErrorComponent,
    SearchFieldComponent,
    StarComponent,
    StripComponent,
    LucidePlus,
    LucideTrash2,
  ],
})
export class ProductComponent {
  private productService = inject(ProductService);
  private categories = inject(CategoryService).categories;
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private injector = inject(Injector);

  /** Shows only products of this category; empty for all of them. */
  categoryId = input<string>('');

  /** Products not on the server yet. */
  waiting = inject(OutboxService).pendingIds;
  products = this.productService.products;
  /** No answer from the server; important only without a copy on the device. */
  failed = signal<boolean>(false);
  searchTerm = signal<string>('');
  shortUnit = shortUnit;

  categoryName = computed<string>(
    () =>
      this.categories()?.find(({ _id }) => _id === this.categoryId())?.name ??
      'Wszystkie produkty',
  );
  groups = computed<ProductGroup[]>(() => {
    const term = simplify(this.searchTerm().trim());
    const picked = this.categoryId();
    const products = (this.products() ?? []).filter(
      ({ name, categoryId }) =>
        simplify(name).includes(term) && (!picked || categoryId?._id === picked),
    );
    return picked ? groupByCategory(products) : favouritesFirst(products);
  });

  constructor() {
    this.productService.fetchProducts().subscribe({
      error: () => this.failed.set(true),
    });
  }

  jumpTo(groupId: string): void {
    document.getElementById('group-' + groupId)?.scrollIntoView();
  }

  open({ _id }: Product): void {
    if (!this.waiting().has(_id)) this.router.navigate(['/produkt-edycja', _id]);
  }

  remove({ _id, name }: Product): void {
    if (this.waiting().has(_id)) {
      openDiscardDialog(this.injector, _id);
      return;
    }
    confirmAction(this.dialog, {
      heading: 'Usunąć produkt?',
      name,
      yes: 'Usuń',
      action: () => this.productService.deleteProduct(_id),
    }).subscribe(() => {
      // On a computer its form can be open.
      if (this.router.url.includes(_id)) this.router.navigate(['/produkty']);
    });
  }
}
