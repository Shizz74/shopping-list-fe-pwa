import { Product, ProductGroup } from 'src/core/interface/product';
import { compareByCategory } from './compare-by-category';

/** Products under the names of their categories, both in alphabetical order. */
export function groupByCategory(products: Product[]): ProductGroup[] {
  const groups = new Map<string, ProductGroup>();
  for (const product of [...products].sort(compareByCategory)) {
    const { _id = '', name = 'Bez kategorii', color = null } =
      product.categoryId ?? {};
    const group = groups.get(_id) ?? { id: _id, name, color, products: [] };
    group.products.push(product);
    groups.set(_id, group);
  }
  return [...groups.values()];
}

/** The same, but with favourites first; they are not repeated below. */
export function favouritesFirst(products: Product[]): ProductGroup[] {
  const favourites = products
    .filter(({ favourite }) => favourite)
    .sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  const groups = groupByCategory(products.filter(({ favourite }) => !favourite));
  if (!favourites.length) return groups;
  return [
    { id: 'favourites', name: 'Ulubione', color: null, products: favourites },
    ...groups,
  ];
}
