import { Product } from 'src/core/interface/product';

/** Sorts by category, then by name. Products without a category go last. */
export function compareByCategory(a: Product, b: Product): number {
  if (!a.categoryId !== !b.categoryId) return a.categoryId ? -1 : 1;

  return (
    (a.categoryId?.name ?? '').localeCompare(b.categoryId?.name ?? '', 'pl') ||
    a.name.localeCompare(b.name, 'pl')
  );
}
