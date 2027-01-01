export interface Product {
    _id: string;
    name: string;
    unit: string;
    amount: number;
    amountToBuy: number;
    active: boolean;
    /** Shared by everyone; missing in copies of products kept on lists. */
    favourite?: boolean;
    categoryId: {
        _id: string;
        name: string;
        color: string;
    } | null; // null when its category was deleted
}

/** What the user fills in; the category is only an id here. */
export interface ProductFormValue {
    name: string;
    categoryId: string;
    unit: string;
}

/** Products of one category, or the favourites. */
export interface ProductGroup {
  id: string;
  name: string;
  /** null for the favourites, which come from many categories */
  color: string | null;
  products: Product[];
}
