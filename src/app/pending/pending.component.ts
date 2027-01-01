import { DatePipe, Location, NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  Injector,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { LucideChevronLeft, LucideTrash2 } from '@lucide/angular';
import { of } from 'rxjs';
import { PendingChange, RefusedList } from 'src/core/interface/pending-change';
import { ConflictService } from 'src/core/offline/conflict.service';
import { writeDraft } from 'src/core/offline/list-draft.storage';
import { PendingService } from 'src/core/offline/pending.service';
import { SyncService } from 'src/core/offline/sync.service';
import { confirmAction } from '../shared/confirm-dialog/confirm-dialog.component';
import { openDiscardDialog } from '../shared/open-discard-dialog';

/** Changes kept on this device because they could not be sent yet. */
@Component({
  selector: 'app-pending',
  templateUrl: './pending.component.html',
  styleUrls: ['./pending.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, NgTemplateOutlet, LucideChevronLeft, LucideTrash2],
})
export class PendingComponent {
  pending = inject(PendingService);
  sync = inject(SyncService);
  private conflictService = inject(ConflictService);
  private dialog = inject(MatDialog);
  private injector = inject(Injector);
  private location = inject(Location);
  private router = inject(Router);

  online = this.sync.online;
  failedAt = this.sync.failedAt;
  waiting = computed<PendingChange[]>(() => [
    ...this.pending.newItems(),
    ...this.pending.listChanges(),
  ]);

  decide({ newItem }: PendingChange): void {
    if (newItem) this.conflictService.ask(newItem);
  }

  discard({ id }: PendingChange): void {
    openDiscardDialog(this.injector, id);
  }

  cancel({ listId, name, changes }: RefusedList): void {
    confirmAction(this.dialog, {
      heading: 'Anulować zmiany?',
      name,
      question: `Liczba zmian: ${changes.length}. Lista wróci do stanu z serwera.`,
      yes: 'Anuluj zmiany',
      action: () => {
        writeDraft(listId, null);
        return of(true);
      },
    }).subscribe();
  }

  goBack(): void {
    // Opened directly, so there is nothing to go back to.
    if (this.router.lastSuccessfulNavigation()?.previousNavigation) {
      this.location.back();
    } else {
      this.router.navigate(['/listy']);
    }
  }
}
