import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialogRef } from '@angular/material/dialog';
import { LucideX } from '@lucide/angular';

/** Look and closing rules of every modal. Use it inside a MatDialog component. */
@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideX],
})
export class ModalComponent {
  private dialogRef = inject(MatDialogRef);

  heading = input.required<string>();
  /** Shows the X button; Escape closes the modal too. */
  showClose = input<boolean>(true);
  closeOnBackdrop = input<boolean>(false);
  /** Blocks closing, e.g. while saving. */
  busy = input<boolean>(false);

  constructor() {
    // Material closes on backdrop and Escape by itself, here inputs decide.
    this.dialogRef.disableClose = true;

    this.dialogRef
      .backdropClick()
      .pipe(takeUntilDestroyed())
      .subscribe(() => {
        if (this.closeOnBackdrop()) this.close();
      });

    this.dialogRef
      .keydownEvents()
      .pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event.key === 'Escape' && this.showClose()) this.close();
      });
  }

  close(): void {
    if (!this.busy()) this.dialogRef.close();
  }
}
