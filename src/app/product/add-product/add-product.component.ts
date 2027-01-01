import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from 'src/core/_service/product.service';
import { ProductFormValue } from 'src/core/interface/product';
import { ProductFormComponent } from '../product-form/product-form.component';
import { OutboxService } from 'src/core/offline/outbox.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProductFormComponent],
})
export class AddProductComponent {
  private productService = inject(ProductService);
  private outbox = inject(OutboxService);
  private router = inject(Router);
  private form = viewChild.required(ProductFormComponent);

  error = signal<boolean>(false);
  message = signal<string>('');
  alert = signal<boolean>(false);
  saving = signal<boolean>(false);

  save(product: ProductFormValue) {
    this.saving.set(true);
    this.productService.saveProduct(product).subscribe({
      next: ({ _id }) => {
        this.saving.set(false);
        this.form().reset();
        this.showAlert(
          this.outbox.pendingIds().has(_id)
            ? 'Zapisane w telefonie. Wyśle się, gdy będzie internet.'
            : 'Zapisane!',
          false,
        );
      },
      error: (error) => {
        this.saving.set(false);
        this.showAlert(
          error.error === 'product_exist'
            ? 'Produkt z taką nazwą już istnieje'
            : 'Ups, coś poszło nie tak. Spróbuj ponownie później.',
          true,
        );
      },
    });
  }

  goBack() {
    this.router.navigate(['/produkty']);
  }

  private showAlert(message: string, error: boolean) {
    this.message.set(message);
    this.error.set(error);
    this.alert.set(true);
    setTimeout(() => this.alert.set(false), 3000);
  }
}
