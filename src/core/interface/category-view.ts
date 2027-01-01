import { Category } from './category';

/** A category with the number of its products. */
export interface CategoryCount extends Category {
  count: number;
  /** Not on the server yet. */
  waiting: boolean;
}

export interface ColorOption {
  color: string;
  /** Another category has it already. */
  taken: boolean;
}
