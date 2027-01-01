import { NewItem } from '../offline/outbox.service';

/** One row on the screen with changes which are not on the server yet. */
export interface PendingChange {
  id: string;
  name: string;
  /** What has changed, e.g. "Nowy produkt" or "Piątek: 4 szt". */
  change: string;
  /** Only for something created on this device; it can be given up. */
  newItem?: NewItem;
}

/** Changes of one list which the server refused; repeating alone won't help. */
export interface RefusedList {
  listId: string;
  name: string;
  changes: PendingChange[];
}
