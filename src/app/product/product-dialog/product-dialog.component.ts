import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ProductService } from 'src/core/_service/product.service';
import { Product, ProductFormValue } from 'src/core/interface/product';
import { ModalComponent } from '../../shared/modal/modal.component';
import { ProductFormComponent } from '../product-form/product-form.component';

/** Adds a product to the catalog; closes with it, or with nothing if cancelled. */
@Component({
  selector: 'app-product-dialog',
  templateUrl: './product-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalComponent, ProductFormComponent],
})
export class ProductDialogComponent {
  private productService = inject(ProductService);
  private dialogRef =
    inject<MatDialogRef<ProductDialogComponent, Product>>(MatDialogRef);

  initialValue = inject<Partial<ProductFormValue>>(MAT_DIALOG_DATA);
  saving = signal<boolean>(false);
  error = signal<string>('');

  save(product: ProductFormValue) {
    this.saving.set(true);
    this.error.set('');
    this.productService.saveProduct(product).subscribe({
      next: (savedProduct) => this.dialogRef.close(savedProduct),
      error: (error) => {
        this.saving.set(false);
        this.error.set(
          error.error === 'product_exist'
            ? 'Produkt z taką nazwą już istnieje'
            : 'Nie udało się dodać produktu. Spróbuj ponownie.',
        );
      },
    });
  }
}
