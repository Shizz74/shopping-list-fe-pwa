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
import { ProductService } from 'src/core/_service/product.service';
import { Product } from 'src/core/interface/product';
import { confirmAction } from '../shared/confirm-dialog/confirm-dialog.component';
import {
  ItemTableComponent,
  TableItem,
} from '../shared/item-table/item-table.component';
import { SearchfilterPipe } from '../shared/pipe/searchfilter.pipe';
import { TableHeaderComponent } from '../shared/table-header/table-header.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SearchfilterPipe, TableHeaderComponent, ItemTableComponent],
})
export class ProductComponent implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  searchTerm = signal('');
  /** null until loaded */
  products = signal<Product[] | null>(null);
  items = computed(() =>
    this.products()?.map(
      ({ _id, name, categoryId }): TableItem => ({
        _id,
        name,
        color: categoryId?.color ?? null,
        note: categoryId ? undefined : 'bez kategorii',
      }),
    ),
  );

  ngOnInit(): void {
    this.productService
      .getAllProducts()
      .subscribe((products) => this.products.set(products));
  }

  open({ _id }: TableItem) {
    this.router.navigate(['/produkt-edycja', _id]);
  }

  remove({ _id, name }: TableItem) {
    confirmAction(this.dialog, {
      heading: 'Usuwanie produktu',
      question: 'Czy na pewno chcesz usunąć produkt?',
      name,
      action: () => this.productService.deleteProduct(_id),
    }).subscribe(() =>
      this.products.update(
        (products) => products?.filter((product) => product._id !== _id) ?? null,
      ),
    );
  }
}
