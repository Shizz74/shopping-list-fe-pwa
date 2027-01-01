import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LucideChevronLeft } from '@lucide/angular';
import { ProductService } from 'src/core/_service/product.service';
import {
  Product,
  ProductFormValue,
  ProductGroup,
} from 'src/core/interface/product';
import { SaveStatus } from 'src/core/interface/save-status';
import { OutboxService } from 'src/core/offline/outbox.service';
import { ProductDialogComponent } from '../../../product/product-dialog/product-dialog.component';
import { favouritesFirst } from '../../../shared/group-products';
import { LoadErrorComponent } from '../../../shared/load-error/load-error.component';
import { SaveStatusComponent } from '../../../shared/save-status/save-status.component';
import { SearchFieldComponent } from '../../../shared/search-field/search-field.component';
import { simplify } from '../../../shared/simplify';
import { StarComponent } from '../../../shared/star/star.component';
import { ProductRowComponent } from '../product-row/product-row.component';

/** All products, to pick the ones to buy. On a computer next to the list. */
@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.component.html',
  styleUrls: ['./add-products.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LoadErrorComponent,
    ProductRowComponent,
    SaveStatusComponent,
    SearchFieldComponent,
    StarComponent,
    LucideChevronLeft,
  ],
})
export class AddProductsComponent {
  private productService = inject(ProductService);
  private dialog = inject(MatDialog);
  private scroll = viewChild.required<ElementRef<HTMLElement>>('scroll');

  /** Amounts already on the list, by product id. */
  amounts = input.required<ReadonlyMap<string, number>>();
  status = input.required<SaveStatus>();
  more = output<Product>();
  less = output<Product>();
  back = output<void>();

  waiting = inject(OutboxService).pendingIds;
  products = this.productService.products;
  failed = signal<boolean>(false);
  searchTerm = signal<string>('');
  groups = computed<ProductGroup[]>(() => {
    const term = simplify(this.searchTerm().trim());
    return favouritesFirst(
      (this.products() ?? []).filter(({ name }) => simplify(name).includes(term)),
    );
  });

  constructor() {
    this.productService.fetchProducts().subscribe({
      error: () => this.failed.set(true),
    });
    // Another search shows its results from the beginning.
    effect(() => {
      this.searchTerm();
      this.scroll().nativeElement.scrollTop = 0;
    });
  }

  /** Adds a product missing from the catalog and puts it on the list. */
  openNewProduct(): void {
    this.dialog
      .open<ProductDialogComponent, Partial<ProductFormValue>, Product>(
        ProductDialogComponent,
        {
          data: { name: this.searchTerm().trim() },
          width: '400px',
          panelClass: 'form_dialog',
        },
      )
      .afterClosed()
      .subscribe((product) => {
        if (!product) return;
        this.more.emit(product);
        // Shows the new product with its amount, as a confirmation.
        this.searchTerm.set(product.name);
      });
  }
}
