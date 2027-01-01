/** One list on the screen with all lists. */
export interface ListTile {
  _id: string;
  name: string;
  /** Bought products, in percent. */
  percent: number;
  info: string;
  /** Empty when everything is on the server. */
  waiting: string;
  /** The whole list is not on the server yet. */
  isNew: boolean;
}
