import { MatSnackBar } from '@angular/material/snack-bar';

/** Short text at the bottom which goes away by itself. */
export function showMessage(snackBar: MatSnackBar, text: string): void {
  snackBar.open(text, undefined, { duration: 3000, panelClass: 'message_bar' });
}
