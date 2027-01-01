export interface TableItem {
  _id: string;
  name: string;
  /** Color of the left border; null gives the default one. */
  color?: string | null;
  /** Grey text after the name. */
  note?: string;
  noOpen?: boolean;
  noDelete?: boolean;
}
