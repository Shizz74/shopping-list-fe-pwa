import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import {
  LucideCircleCheck,
  LucideCircleMinus,
  LucideCirclePlus,
  LucideLock,
} from '@lucide/angular';
import { NgxSpinnerModule } from 'ngx-spinner';
import { SearchfilterPipe } from '../../../shared/pipe/searchfilter.pipe';
import { TableHeaderComponent } from '../../../shared/table-header/table-header.component';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { of } from 'rxjs';
import { confirmAction } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { ProductDialogComponent } from '../../../product/product-dialog/product-dialog.component';
import { Product, ProductFormValue } from 'src/core/interface/product';
import { ProductService } from 'src/core/_service/product.service';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { SaveStatusComponent } from '../../../shared/save-status/save-status.component';
import { compareByCategory } from '../../../shared/compare-by-category';
import { LoadErrorComponent } from '../../../shared/load-error/load-error.component';
import { ListEditorStore } from '../list-editor.store';
import { ProductRowComponent } from '../product-row/product-row.component';
import { ScreenGuardComponent } from '../screen-guard/screen-guard.component';

interface ProductGroup {
  id: string;
  name: string;
  products: Product[];
}

@Component({
  selector: 'app-edit-list',
  templateUrl: './edit-list.component.html',
  styleUrls: ['./edit-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgxSpinnerModule,
    SearchfilterPipe,
    ProductRowComponent,
    TableHeaderComponent,
    SaveStatusComponent,
    LoadErrorComponent,
    LucideCircleCheck,
    LucideCircleMinus,
    LucideCirclePlus,
    LucideLock,
    ScreenGuardComponent,
  ],
  providers: [ListEditorStore],
})
export class EditListComponent implements OnInit {
  store = inject(ListEditorStore);
  products = signal<Product[] | null>(null);
  productsFailed = signal(false);
  listOfProducts = this.store.products;
  listOfProductsToBuy = computed(() =>
    this.sortProducts(
      this.listOfProducts().filter((product) => product.active === true),
    ),
  );
  /** Products to buy under their category names, in the same order. */
  groupsToBuy = computed(() => {
    const groups = new Map<string, ProductGroup>();
    for (const product of this.listOfProductsToBuy()) {
      const id = product.categoryId?._id ?? '';
      const name = product.categoryId?.name ?? 'Bez kategorii';
      const group = groups.get(id) ?? { id, name, products: [] };
      group.products.push(product);
      groups.set(id, group);
    }
    return [...groups.values()];
  });
  listOfProductsBought = computed(() =>
    this.sortProducts(
      this.listOfProducts().filter((product) => product.active === false),
    ),
  );
  productsToDisplay = computed(() => {
    const amounts = new Map(
      this.listOfProductsToBuy().map((product) => [
        product._id,
        product.amountToBuy,
      ]),
    );

    return (this.products() ?? []).map((product) => ({
      ...product,
      amountToBuy: amounts.get(product._id) ?? 0,
    }));
  });
  boughtOpen = signal(false);
  searchTerm = signal('');
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);
  addModalOpen: boolean = false;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService,
  ) {
    inject(DestroyRef).onDestroy(() => this.snackBar.dismiss());

    effect(() => {
      if (this.store.loadState() === 'loading') {
        this.spinner.show('main');
      } else {
        this.spinner.hide('main');
      }
    });
  }

  ngOnInit(): void {
    this.store.load(this.route.snapshot.paramMap.get('id') ?? '');
    this.getListOfProducts();
  }

  openProductsModalFn() {
    this.addModalOpen = !this.addModalOpen;
  }

  getListOfProducts() {
    this.spinner.show('add-spinner');
    if (!this.products()) {
      this.productService.getAllProducts().subscribe({
        next: (res) => {
          this.products.set(this.sortProducts(res));
          this.spinner.hide('add-spinner');
        },
        error: () => {
          this.productsFailed.set(true);
          this.spinner.hide('add-spinner');
        },
      });
    }
  }

  /** Adds a product missing from the catalog and puts it on the list. */
  openNewProduct() {
    this.dialog
      .open<ProductDialogComponent, Partial<ProductFormValue>, Product>(
        ProductDialogComponent,
        { data: { name: this.searchTerm().trim() }, width: '400px' },
      )
      .afterClosed()
      .subscribe((product) => {
        if (!product) return;
        this.products.update((products) =>
          this.sortProducts([...(products ?? []), product]),
        );
        this.addToList(product);
        // Shows the new product with its amount, as a confirmation.
        this.searchTerm.set(product.name);
      });
  }

  addToList(product: Product) {
    this.store.update((products) => {
      const existingProduct = products.find((item) => item._id === product._id);
      if (existingProduct) {
        // An already bought product goes back to the list with a fresh amount.
        const currentAmount = existingProduct.active
          ? existingProduct.amountToBuy
          : 0;
        return products.map((item) =>
          item._id === product._id
            ? {
                ...item,
                amountToBuy: currentAmount + product.amount,
                active: true,
              }
            : item,
        );
      }

      return [
        ...products,
        { ...product, amountToBuy: product.amount, active: true },
      ];
    });
  }

  removeFromList(product: Product) {
    this.store.update((products) => {
      const existingProduct = products.find((item) => item._id === product._id);
      if (!existingProduct?.active) return products;

      const remainingAmount = existingProduct.amountToBuy - product.amount;
      if (remainingAmount <= 0) {
        return products.filter((item) => item._id !== product._id);
      }

      return products.map((item) =>
        item._id === product._id
          ? { ...item, amountToBuy: remainingAmount }
          : item,
      );
    });

    // In the catalog one tap brings it back, so "undo" is not needed there.
    const removed = !this.listOfProducts().some(
      (item) => item._id === product._id,
    );
    if (removed && !this.addModalOpen) this.offerUndo(product, 'usunięte');
  }

  alreadyBought(product: Product) {
    this.store.update((products) =>
      products.map((item) =>
        item._id === product._id ? { ...item, active: !item.active } : item,
      ),
    );
    if (product.active) this.offerUndo(product, 'kupione');
  }

  /** Removes bought products from this list only, not from the catalog. */
  clearBought() {
    confirmAction(this.dialog, {
      heading: 'Czyszczenie kupionych',
      question: 'Czy na pewno chcesz usunąć z listy kupione produkty?',
      name: `Kupione (${this.listOfProductsBought().length})`,
      action: () => {
        this.store.update((products) => products.filter((item) => item.active));
        return of(true);
      },
    }).subscribe(() => this.boughtOpen.set(false));
  }

  /** `product` is the product as it was before the change. */
  private offerUndo(product: Product, change: string) {
    this.snackBar
      .open(`${product.name} – ${change}`, 'Cofnij', {
        duration: 5000,
        panelClass: 'undo_bar',
      })
      .onAction()
      .subscribe(() =>
        this.store.update((products) => [
          ...products.filter((item) => item._id !== product._id),
          product,
        ]),
      );
  }

  private sortProducts(products: Product[]): Product[] {
    return [...products].sort(compareByCategory);
  }
}
