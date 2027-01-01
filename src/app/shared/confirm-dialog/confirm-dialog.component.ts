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
import { ConfirmDialogData } from 'src/core/interface/confirm-dialog';
import { failureMessage } from 'src/core/offline/failure-message';
import { ModalComponent } from '../modal/modal.component';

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
  busy = signal<boolean>(false);
  error = signal<string>('');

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
