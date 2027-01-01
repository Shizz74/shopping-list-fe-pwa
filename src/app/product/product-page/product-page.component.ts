import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { LucideChevronLeft } from '@lucide/angular';
import { Observable } from 'rxjs';
import { ProductService } from 'src/core/_service/product.service';
import { ProductFormValue } from 'src/core/interface/product';
import { OutboxService } from 'src/core/offline/outbox.service';
import { showMessage } from '../../shared/show-message';
import { productErrorMessage } from '../product-error';
import { ProductFormComponent } from '../product-form/product-form.component';

/** Adds or edits a product in the catalog. */
@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['../../shared/style/form-page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ProductFormComponent, LucideChevronLeft],
})
export class ProductPageComponent implements OnInit {
  private productService = inject(ProductService);
  private pendingIds = inject(OutboxService).pendingIds;
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  /** Empty for a new product. */
  id = input.required<string>();
  /** Suggested for a new product. */
  categoryId = input<string>('');

  product = signal<Partial<ProductFormValue> | undefined>(undefined);
  saving = signal<boolean>(false);
  error = signal<string>('');

  ngOnInit(): void {
    if (!this.id()) {
      this.product.set({ categoryId: this.categoryId() });
      return;
    }
    const stored = this.productService
      .products()
      ?.find(({ _id }) => _id === this.id());
    if (stored) {
      const { name, unit, categoryId } = stored;
      this.product.set({ name, unit, categoryId: categoryId?._id ?? '' });
      return;
    }
    this.productService.getSpecProduct(this.id()).subscribe({
      next: (product) => this.product.set(product),
      error: (error) => this.error.set(productErrorMessage(error)),
    });
  }

  save(product: ProductFormValue): void {
    this.saving.set(true);
    this.error.set('');
    const saved: Observable<{ _id: string }> = this.id()
      ? this.productService.editProduct(this.id(), product)
      : this.productService.saveProduct(product);
    saved.subscribe({
      next: ({ _id }) => {
        showMessage(
          this.snackBar,
          this.pendingIds().has(_id)
            ? 'Zapisane na tym urządzeniu. Wyśle się, gdy będzie internet.'
            : 'Zapisano',
        );
        this.goBack();
      },
      error: (error) => {
        this.saving.set(false);
        this.error.set(productErrorMessage(error));
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/produkty']);
  }
}
