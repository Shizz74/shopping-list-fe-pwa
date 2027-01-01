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
import { TableItem } from 'src/core/interface/table-item';
import { OutboxService } from 'src/core/offline/outbox.service';
import { confirmAction } from '../shared/confirm-dialog/confirm-dialog.component';
import { ItemTableComponent } from '../shared/item-table/item-table.component';
import { SearchfilterPipe } from '../shared/pipe/searchfilter.pipe';
import { TableHeaderComponent } from '../shared/table-header/table-header.component';
import { LoadErrorComponent } from '../shared/load-error/load-error.component';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SearchfilterPipe,
    TableHeaderComponent,
    ItemTableComponent,
    LoadErrorComponent,
  ],
})
export class ProductComponent implements OnInit {
  private productService = inject(ProductService);
  private outbox = inject(OutboxService);
  private router = inject(Router);
  private dialog = inject(MatDialog);

  searchTerm = signal<string>('');
  /** null until loaded */
  products = signal<Product[] | null>(null);
  /** No data from the server and no copy on the device. */
  failed = signal<boolean>(false);
  items = computed(() =>
    this.products()?.map(
      ({ _id, name, categoryId }): TableItem => ({
        _id,
        name,
        color: categoryId?.color ?? null,
        ...(this.outbox.pendingIds().has(_id)
          ? { note: 'czeka na wysłanie', noOpen: true, noDelete: true }
          : { note: categoryId ? undefined : 'bez kategorii' }),
      }),
    ),
  );

  ngOnInit(): void {
    this.productService
      .getAllProducts()
      .subscribe({
        next: (products) => this.products.set(products),
        error: () => this.failed.set(true),
      });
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
