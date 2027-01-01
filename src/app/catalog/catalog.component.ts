import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { LucidePlus } from '@lucide/angular';
import { filter, map, startWith } from 'rxjs/operators';
import { isWide } from 'src/core/wide-screen';
import { CategoryPageComponent } from '../category/category-page/category-page.component';
import { CategoryComponent } from '../category/category.component';
import { ProductPageComponent } from '../product/product-page/product-page.component';
import { ProductComponent } from '../product/product.component';

/**
 * Products, categories and their forms: one of them on a phone, all of them
 * side by side on a computer. The address tells which one is open.
 */
@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    RouterLinkActive,
    CategoryComponent,
    CategoryPageComponent,
    ProductComponent,
    ProductPageComponent,
    LucidePlus,
  ],
})
export class CatalogComponent {
  private route = inject(ActivatedRoute);
  private child = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
      map(() => this.route.snapshot.firstChild),
    ),
  );

  wide = isWide;
  view = computed<string>(() => this.child()?.data['view'] ?? 'products');
  /** Empty for a new product or category. */
  id = computed<string>(() => this.child()?.params['id'] ?? '');
  editing = computed<boolean>(() =>
    ['product', 'category'].includes(this.view()),
  );
  /** Shows only products of this category; empty for all of them. */
  pickedCategory = signal<string>('');
}
