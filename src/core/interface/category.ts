export interface Category {
    _id: string,
    name: string,
    color: string
}

/** What the user fills in. */
export type CategoryFormValue = Omit<Category, '_id'>;