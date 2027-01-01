import { Observable } from 'rxjs';

export interface ConfirmDialogData {
  heading: string;
  /** Name of the item the question is about. */
  name: string;
  /** What else happens, if that is not obvious. */
  question?: string;
  /** Text of the button which runs the action. */
  yes: string;
  /** The dialog stays open until it succeeds. */
  action: () => Observable<unknown>;
}
