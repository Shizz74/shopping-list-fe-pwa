import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom, Observable } from 'rxjs';
import { CategoryService } from 'src/core/_service/category.service';
import { ListsService } from 'src/core/_service/lists.service';
import { ProductService } from 'src/core/_service/product.service';
import { Category } from 'src/core/interface/category';
import { Product } from 'src/core/interface/product';
import { ConflictService } from 'src/core/offline/conflict.service';
import {
  draftListIds,
  parseDraft,
  readDraft,
  writeDraft,
} from 'src/core/offline/list-draft.storage';
import { NewItem, OutboxService } from 'src/core/offline/outbox.service';
import { SyncService } from 'src/core/offline/sync.service';

type Item = NewItem['item'];

/** Applies the user's decision everywhere the new item is already used. */
@Injectable({ providedIn: 'root' })
export class ConflictResolver {
  private outbox = inject(OutboxService);
  private sync = inject(SyncService);
  private conflicts = inject(ConflictService);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);
  private listsService = inject(ListsService);
  private router = inject(Router);

  /** Current items of the same kind, without the refused one. */
  async loadOthers({ kind, item }: NewItem): Promise<Item[]> {
    const request: Observable<Item[]> =
      kind === 'product'
        ? this.productService.fetchProducts()
        : kind === 'category'
          ? this.categoryService.fetchCategories()
          : this.listsService.fetchLists();
    const items = await firstValueFrom(request);
    return items.filter(({ _id }) => _id !== item._id);
  }

  /** Sends the item again, usually with a new name or color. */
  async retry(
    { kind, item }: NewItem,
    change: { name?: string; color?: string } = {},
  ): Promise<void> {
    await this.conflicts.changeData(() => {
      this.outbox.retry(item._id, change);
      if (kind === 'product') {
        this.changeProducts(item._id, (product) => ({ ...product, ...change }));
      }
      if (kind === 'category') {
        this.changeCategory(item._id, (category) => ({ ...category, ...change }));
      }
    });
    this.sync.sendNow();
  }

  /** Number of changes which would go away together with the item. */
  countProducts({ kind, item }: NewItem): number {
    return kind === 'list'
      ? parseDraft(readDraft(item._id)).upsert.length
      : this.outbox
          .products()
          .filter(({ categoryId }) => categoryId?._id === item._id).length;
  }

  /**
   * Gives up the new item; the server has never had it. Products of a category
   * need another one.
   */
  async discard({ kind, item }: NewItem, moveTo?: Category): Promise<void> {
    const openHere = this.router.url.includes(item._id);
    await this.conflicts.changeData(
      () => {
        if (kind === 'product') {
          this.changeDrafts((products) =>
            products.filter(({ _id }) => _id !== item._id),
          );
        }
        if (kind === 'category' && moveTo) {
          this.changeCategory(item._id, () => moveTo);
        }
        if (kind === 'list') writeDraft(item._id, null);
        this.outbox.remove(item._id);
      },
      openHere ? '/listy' : undefined,
    );
    this.sync.sendNow();
  }

  /** Replaces the new item with the one from the server. */
  async useExisting({ kind, item }: NewItem, existing: Item): Promise<void> {
    const openHere = this.router.url.includes(item._id);
    await this.conflicts.changeData(
      () => {
        if (kind === 'product') {
          this.changeProducts(item._id, (product) =>
            this.withAmountOf(product, existing as Product),
          );
        }
        if (kind === 'category') {
          this.changeCategory(item._id, () => existing as Category);
        }
        if (kind === 'list') this.moveDraft(item._id, existing._id);
        this.outbox.remove(item._id);
      },
      openHere ? `/lista-edycja/${existing._id}` : undefined,
    );
    this.sync.sendNow();
  }

  /** The same number of taps, as the units can be different. */
  private withAmountOf(added: Product, existing: Product): Product {
    const taps = added.amountToBuy / added.amount;
    return {
      ...existing,
      amountToBuy: taps * existing.amount,
      active: added.active,
    };
  }

  private changeCategory(
    _id: string,
    change: (category: Category) => Category,
  ): void {
    const inCategory = (product: Product): Product =>
      product.categoryId?._id === _id
        ? { ...product, categoryId: change(product.categoryId) }
        : product;
    this.outbox.changeProducts(inCategory);
    this.changeDrafts((products) => products.map(inCategory));
  }

  private changeProducts(
    _id: string,
    change: (product: Product) => Product,
  ): void {
    this.changeDrafts((products) => {
      const product = products.find((item) => item._id === _id);
      if (!product) return products;
      const changed = change(product);
      // The existing product may be on the list too; one is enough.
      return [
        ...products.filter((item) => item !== product && item._id !== changed._id),
        changed,
      ];
    });
  }

  private changeDrafts(change: (products: Product[]) => Product[]): void {
    for (const listId of draftListIds()) {
      const { upsert, remove } = parseDraft(readDraft(listId));
      this.storeDraft(listId, change(upsert), remove);
    }
  }

  /** Adds products of the new list to the existing one. */
  private moveDraft(from: string, to: string): void {
    const added = parseDraft(readDraft(from)).upsert;
    const current = parseDraft(readDraft(to));
    const ids = new Set(added.map(({ _id }) => _id));
    this.storeDraft(
      to,
      [...current.upsert.filter(({ _id }) => !ids.has(_id)), ...added],
      current.remove,
    );
    writeDraft(from, null);
  }

  private storeDraft(listId: string, upsert: Product[], remove: string[]): void {
    const ids = new Set(upsert.map(({ _id }) => _id));
    const removed = remove.filter((_id) => !ids.has(_id));
    const isEmpty = !upsert.length && !removed.length;
    writeDraft(
      listId,
      isEmpty ? null : JSON.stringify({ upsert, remove: removed }),
    );
  }
}
