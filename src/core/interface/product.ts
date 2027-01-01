export interface Product {
    _id: string;
    name: string;
    unit: string;
    amount: number;
    amountToBuy: number;
    active: boolean;
    categoryId: {
        _id: string;
        name: string;
        color: string;
        date: Date;
    } | null; // null when its category was deleted
}

/** What the user fills in; the category is only an id here. */
export interface ProductFormValue {
    name: string;
    categoryId: string;
    unit: string;
}
