import { Location } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  LucideCheck,
  LucideChevronDown,
  LucideChevronLeft,
  LucideLock,
  LucidePlus,
} from '@lucide/angular';
import { of } from 'rxjs';
import { map } from 'rxjs/operators';
import { ListsService } from 'src/core/_service/lists.service';
import { Product } from 'src/core/interface/product';
import { OutboxService } from 'src/core/offline/outbox.service';
import { shortUnit } from 'src/core/short-unit';
import { isWide } from 'src/core/wide-screen';
import { compareByCategory } from '../../../shared/compare-by-category';
import { confirmAction } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { groupByCategory } from '../../../shared/group-products';
import { LoadErrorComponent } from '../../../shared/load-error/load-error.component';
import { SaveStatusComponent } from '../../../shared/save-status/save-status.component';
import { StripComponent } from '../../../shared/strip/strip.component';
import { AddProductsComponent } from '../add-products/add-products.component';
import { ListEditorStore } from '../list-editor.store';
import { ProductRowComponent } from '../product-row/product-row.component';
import { ScreenGuardComponent } from '../screen-guard/screen-guard.component';

@Component({
  selector: 'app-edit-list',
  templateUrl: './edit-list.component.html',
  styleUrls: ['./edit-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    AddProductsComponent,
    LoadErrorComponent,
    ProductRowComponent,
    SaveStatusComponent,
    ScreenGuardComponent,
    StripComponent,
    LucideCheck,
    LucideChevronDown,
    LucideChevronLeft,
    LucideLock,
    LucidePlus,
  ],
  providers: [ListEditorStore],
})
export class EditListComponent {
  store = inject(ListEditorStore);
  private listsService = inject(ListsService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private location = inject(Location);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  wide = isWide;
  /** Products not on the server yet. */
  waiting = inject(OutboxService).pendingIds;
  private id: string = this.route.snapshot.params['id'];
  private storedName = '';
  /** Kept also when somebody else has just deleted the list. */
  name = computed<string>(
    () =>
      (this.storedName =
        this.listsService.storedList(this.id)?.name ?? this.storedName),
  );

  products = this.store.products;
  groupsToBuy = computed(() =>
    groupByCategory(this.products().filter(({ active }) => active)),
  );
  bought = computed<Product[]>(() =>
    this.products()
      .filter(({ active }) => !active)
      .sort(compareByCategory),
  );
  boughtOpen = signal<boolean>(false);
  /** Only products to buy; a bought one is added again from zero. */
  amounts = computed<ReadonlyMap<string, number>>(
    () =>
      new Map(
        this.products()
          .filter(({ active }) => active)
          .map(({ _id, amountToBuy }) => [_id, amountToBuy]),
      ),
  );

  /** A part of the address, so "back" on the phone returns to the list. */
  adding = toSignal<boolean, boolean>(
    this.route.queryParamMap.pipe(map((params) => params.has('dodaj'))),
    { initialValue: false },
  );
  private cameFromList = false;

  constructor() {
    this.store.load(this.id);
    inject(DestroyRef).onDestroy(() => this.snackBar.dismiss());
  }

  startAdding(): void {
    this.cameFromList = true;
    this.snackBar.dismiss();
    this.router.navigate([], { queryParams: { dodaj: 1 } });
  }

  stopAdding(): void {
    if (this.cameFromList) this.location.back();
    else this.router.navigate([], { replaceUrl: true });
  }

  addToList(product: Product): void {
    this.store.update((products) => {
      const current = products.find(({ _id }) => _id === product._id);
      // An already bought product goes back to the list with a fresh amount.
      const amount = current?.active ? current.amountToBuy : 0;
      const changed: Product = {
        ...(current ?? product),
        amountToBuy: amount + product.amount,
        active: true,
      };
      return current
        ? products.map((item) => (item === current ? changed : item))
        : [...products, changed];
    });
  }

  removeFromList(product: Product): void {
    this.store.update((products) =>
      products
        .map((item) =>
          item._id === product._id && item.active
            ? { ...item, amountToBuy: item.amountToBuy - product.amount }
            : item,
        )
        .filter(({ amountToBuy }) => amountToBuy > 0),
    );
  }

  toggleBought(product: Product): void {
    this.store.update((products) =>
      products.map((item) =>
        item._id === product._id ? { ...item, active: !item.active } : item,
      ),
    );
    if (product.active) this.offerUndo(product);
    else this.snackBar.dismiss();
  }

  /** Removes bought products from this list only, not from the catalog. */
  clearBought(): void {
    confirmAction(this.dialog, {
      heading: 'Wyczyścić kupione?',
      name: `Kupione (${this.bought().length})`,
      question: 'Znikną z tej listy, ale zostaną w katalogu.',
      yes: 'Wyczyść',
      action: () => {
        this.snackBar.dismiss();
        this.store.update((products) => products.filter((item) => item.active));
        return of(true);
      },
    }).subscribe(() => this.boughtOpen.set(false));
  }

  amountOf({ amountToBuy, unit }: Product): string {
    return `${amountToBuy} ${shortUnit(unit)}`;
  }

  /** `product` is the product as it was before the change. */
  private offerUndo(product: Product): void {
    this.snackBar
      .open(`${product.name} – kupione`, 'Cofnij', {
        duration: 5000,
        panelClass: 'message_bar',
      })
      .onAction()
      .subscribe(() =>
        this.store.update((products) => [
          ...products.filter((item) => item._id !== product._id),
          product,
        ]),
      );
  }
}
