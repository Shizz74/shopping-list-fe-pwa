import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/core/_service/product.service';
import { ProductFormValue } from 'src/core/interface/product';
import { failureMessage } from 'src/core/offline/failure-message';
import { ProductFormComponent } from '../product-form/product-form.component';

const ERROR_MESSAGE = 'Ups, coś poszło nie tak. Spróbuj ponownie później.';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ProductFormComponent],
})
export class EditProductComponent implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);
  private id: string = inject(ActivatedRoute).snapshot.params['id'];

  product = signal<ProductFormValue | undefined>(undefined);
  error = signal<boolean>(false);
  message = signal<string>('');
  alert = signal<boolean>(false);
  saving = signal<boolean>(false);

  ngOnInit(): void {
    this.productService.getSpecProduct(this.id).subscribe({
      next: (product) => this.product.set(product),
      error: (error) =>
        this.showAlert(failureMessage(error, ERROR_MESSAGE), true),
    });
  }

  save(product: ProductFormValue) {
    this.saving.set(true);
    this.productService.editProduct(this.id, product).subscribe({
      next: () => {
        this.showAlert('Zapisane!', false);
        setTimeout(() => this.goBack(), 3000);
      },
      error: (error) => {
        this.saving.set(false);
        this.showAlert(failureMessage(error, ERROR_MESSAGE), true);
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
