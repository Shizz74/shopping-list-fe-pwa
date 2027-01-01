import { Observable } from 'rxjs';

export interface ConfirmDialogData {
  heading: string;
  question: string;
  /** Name of the item the question is about. */
  name: string;
  /** Runs after "Tak"; the dialog stays open until it succeeds. */
  action: () => Observable<unknown>;
}
