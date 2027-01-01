import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { LucideMinus, LucidePlus } from '@lucide/angular';
import { Product } from 'src/core/interface/product';
import { shortUnit } from 'src/core/short-unit';
import { StripComponent } from '../../../shared/strip/strip.component';

/** One product with its amount. A star and other buttons go between the tags. */
@Component({
  selector: 'app-product-row',
  templateUrl: './product-row.component.html',
  styleUrls: ['./product-row.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StripComponent, LucideMinus, LucidePlus],
})
export class ProductRowComponent {
  product = input.required<Product>();
  /** 0 when the product is not on the list; then only its unit is shown. */
  amount = input.required<number>();
  /** Not on the server yet. */
  waiting = input<boolean>(false);
  more = output<void>();
  less = output<void>();

  unit = computed<string>(() => shortUnit(this.product().unit));
}
