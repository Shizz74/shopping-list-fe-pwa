import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { LucideCirclePlus } from '@lucide/angular';
import { Product } from 'src/core/interface/product';
import { UnitShortPipe } from '../../../shared/pipe/unit-short.pipe';

/** One product with its amount. Buttons go between the tags of the component. */
@Component({
  selector: 'app-product-row',
  templateUrl: './product-row.component.html',
  styleUrls: ['./product-row.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UnitShortPipe, LucideCirclePlus],
  host: {
    class: 'table_row',
    '[style.border-left]':
      "'4px solid ' + (product().categoryId?.color || 'blue')",
  },
})
export class ProductRowComponent {
  product = input.required<Product>();
  /** Plus with a gradient, showing that the name adds the product. */
  showPlus = input<boolean>(false);
  bought = input<boolean>(false);
  nameClick = output<void>();
}
