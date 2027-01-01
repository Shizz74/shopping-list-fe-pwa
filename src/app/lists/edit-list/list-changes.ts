import { ListChanges } from 'src/core/interface/list';
import { Product } from 'src/core/interface/product';

/** Finds what has to be sent to turn `base` into `draft`. */
export function diffProducts(base: Product[], draft: Product[]): ListChanges {
  const baseById = new Map(base.map((product) => [product._id, product]));
  const draftIds = new Set(draft.map((product) => product._id));

  return {
    upsert: draft.filter((product) => {
      const previous = baseById.get(product._id);
      return (
        !previous ||
        previous.amountToBuy !== product.amountToBuy ||
        previous.active !== product.active
      );
    }),
    remove: base
      .filter((product) => !draftIds.has(product._id))
      .map((product) => product._id),
  };
}

/** Puts local changes on top of another (usually newer) version of the list. */
export function applyChanges(
  products: Product[],
  changes: ListChanges,
): Product[] {
  const removed = new Set(changes.remove);
  const changed = new Map(
    changes.upsert.map((product) => [product._id, product]),
  );
  const currentIds = new Set(products.map((product) => product._id));

  return [
    ...products
      .filter((product) => !removed.has(product._id))
      .map((product) => changed.get(product._id) ?? product),
    ...changes.upsert.filter((product) => !currentIds.has(product._id)),
  ];
}

export function hasChanges(changes: ListChanges): boolean {
  return changes.upsert.length > 0 || changes.remove.length > 0;
}
