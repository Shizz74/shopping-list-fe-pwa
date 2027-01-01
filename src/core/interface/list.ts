import { Product } from "./product";

export interface List {
    _id: string;
    name: string;
    products: Product[];
    /** Creation date, ISO format. */
    date: string;
}

export interface ListChanges {
    /** Products added to the list or changed on it. */
    upsert: Product[];
    /** Ids of products removed from the list. */
    remove: string[];
}

/** What the screen of one list shows. */
export type LoadState = 'loading' | 'ready' | 'failed' | 'deleted';
