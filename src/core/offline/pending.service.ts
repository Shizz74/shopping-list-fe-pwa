import { computed, inject, Injectable } from '@angular/core';
import { ListsService } from '../_service/lists.service';
import { PendingChange, RefusedList } from '../interface/pending-change';
import { Product } from '../interface/product';
import { shortUnit } from '../short-unit';
import {
  draftListIds,
  draftVersion,
  parseDraft,
  readDraft,
} from './list-draft.storage';
import { NewItem, OutboxService } from './outbox.service';
import { SyncService } from './sync.service';

const NEW_ITEM: Record<NewItem['kind'], string> = {
  category: 'Nowa kategoria',
  product: 'Nowy produkt',
  list: 'Nowa lista',
};

/** Everything that is on this device and not on the server yet, by name. */
@Injectable({ providedIn: 'root' })
export class PendingService {
  private outbox = inject(OutboxService);
  private sync = inject(SyncService);
  private listsService = inject(ListsService);

  /** They need a decision of the user, e.g. because of a taken name. */
  readonly conflicts = computed<PendingChange[]>(() =>
    this.outbox.conflicts().map(toPendingChange),
  );
  readonly newItems = computed<PendingChange[]>(() =>
    this.outbox
      .items()
      .filter(({ conflict }) => !conflict)
      .map(toPendingChange),
  );
  private changedLists = computed<RefusedList[]>(() => {
    draftVersion();
    return draftListIds().map((listId) => this.changedList(listId));
  });
  readonly listChanges = computed<PendingChange[]>(() => {
    const refused = new Set(this.sync.rejectedListIds());
    return this.changedLists()
      .filter(({ listId }) => !refused.has(listId))
      .flatMap(({ changes }) => changes);
  });
  readonly refusedLists = computed<RefusedList[]>(() => {
    const refused = new Set(this.sync.rejectedListIds());
    return this.changedLists().filter(({ listId }) => refused.has(listId));
  });

  readonly count = computed<number>(
    () =>
      this.outbox.items().length +
      this.changedLists().reduce((sum, { changes }) => sum + changes.length, 0),
  );
  /** A usual save takes a moment, so only a delayed one is worth a message. */
  readonly stuck = computed<boolean>(
    () =>
      this.count() > 0 &&
      (!this.sync.online() ||
        !!this.sync.failedAt() ||
        this.refusedLists().length > 0),
  );

  private changedList(listId: string): RefusedList {
    const list = this.listsService.storedList(listId);
    const name = list?.name ?? 'Lista';
    const { upsert, remove } = parseDraft(readDraft(listId));
    const names = new Map(
      list?.products.map((product) => [product._id, product.name]),
    );
    return {
      listId,
      name,
      changes: [
        ...upsert.map((product) => ({
          id: listId + product._id,
          name: product.name,
          change: `${name}: ${amount(product)}`,
        })),
        ...remove.map((_id) => ({
          id: listId + _id,
          name: names.get(_id) ?? 'Produkt',
          change: `${name}: usunięte z listy`,
        })),
      ],
    };
  }
}

function toPendingChange(newItem: NewItem): PendingChange {
  const { kind, item } = newItem;
  return { id: item._id, name: item.name, change: NEW_ITEM[kind], newItem };
}

function amount({ active, amountToBuy, unit }: Product): string {
  return active ? `${amountToBuy} ${shortUnit(unit)}` : 'kupione';
}
