import { Injector } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { OutboxService } from 'src/core/offline/outbox.service';

/** Asks about giving up something the server doesn't have yet. */
export async function openDiscardDialog(
  injector: Injector,
  _id: string,
): Promise<void> {
  // Rarely needed, so it is not a part of the start of the app.
  const { DiscardDialogComponent } = await import(
    './discard-dialog/discard-dialog.component'
  );
  // It may have been sent in the meantime.
  const entry = injector
    .get(OutboxService)
    .items()
    .find(({ item }) => item._id === _id);
  if (!entry) return;
  injector
    .get(MatDialog)
    .open(DiscardDialogComponent, { data: entry, width: '400px' });
}
