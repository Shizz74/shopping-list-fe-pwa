import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { Observable } from 'rxjs';
import { filter } from 'rxjs/operators';
import { failureMessage } from 'src/core/offline/failure-message';
import { ModalComponent } from '../modal/modal.component';

export interface ConfirmDialogData {
  heading: string;
  question: string;
  /** Name of the item the question is about. */
  name: string;
  /** Runs after "Tak"; the dialog stays open until it succeeds. */
  action: () => Observable<unknown>;
}

@Component({
  selector: 'app-confirm-dialog',
  templateUrl: './confirm-dialog.component.html',
  styleUrls: ['./confirm-dialog.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalComponent],
})
export class ConfirmDialogComponent {
  private dialogRef =
    inject<MatDialogRef<ConfirmDialogComponent, boolean>>(MatDialogRef);

  data = inject<ConfirmDialogData>(MAT_DIALOG_DATA);
  busy = signal(false);
  error = signal('');

  confirm() {
    this.busy.set(true);
    this.error.set('');
    this.data.action().subscribe({
      next: () => this.dialogRef.close(true),
      error: (error) => {
        this.busy.set(false);
        this.error.set(failureMessage(error, 'Nie udało się. Spróbuj ponownie.'));
      },
    });
  }
}

/** Asks and runs the action; emits only when the action succeeded. */
export function confirmAction(
  dialog: MatDialog,
  data: ConfirmDialogData,
): Observable<unknown> {
  return dialog
    .open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
      ConfirmDialogComponent,
      { data, width: '400px' },
    )
    .afterClosed()
    .pipe(filter(Boolean));
}
