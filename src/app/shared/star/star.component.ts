import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LucideStar } from '@lucide/angular';
import { ProductService } from 'src/core/_service/product.service';
import { Product } from 'src/core/interface/product';
import { failureMessage } from 'src/core/offline/failure-message';
import { showMessage } from '../show-message';

/** Adds the product to favourites, shared by everyone, or removes it. */
@Component({
  selector: 'app-star',
  template: `
    <button
      type="button"
      class="icon_btn"
      aria-label="Ulubiony"
      [attr.aria-pressed]="!!product().favourite"
      [disabled]="disabled()"
      (click)="toggle()"
    >
      <svg lucideStar size="22" [class.on]="product().favourite"></svg>
    </button>
  `,
  styles: `
    svg {
      color: #a8a2b6;
    }
    .on {
      color: #ffd60a;
      fill: #ffd60a;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideStar],
})
export class StarComponent {
  private productService = inject(ProductService);
  private snackBar = inject(MatSnackBar);

  product = input.required<Product>();
  /** The server doesn't know this product yet. */
  disabled = input<boolean>(false);

  toggle(): void {
    const { _id, favourite } = this.product();
    this.productService.setFavourite(_id, !favourite).subscribe({
      error: (error) =>
        showMessage(
          this.snackBar,
          failureMessage(error, 'Nie udało się zapisać ulubionego.'),
        ),
    });
  }
}
