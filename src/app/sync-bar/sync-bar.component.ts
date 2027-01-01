import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideChevronRight, LucideWifiOff } from '@lucide/angular';
import { ConflictService } from 'src/core/offline/conflict.service';
import { OutboxService } from 'src/core/offline/outbox.service';
import { PendingService } from 'src/core/offline/pending.service';
import { SyncService } from 'src/core/offline/sync.service';

/** Shown only when something is not on the server yet. */
@Component({
  selector: 'app-sync-bar',
  templateUrl: './sync-bar.component.html',
  styleUrls: ['./sync-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideChevronRight, LucideWifiOff],
})
export class SyncBarComponent {
  private pending = inject(PendingService);
  private conflictService = inject(ConflictService);
  private router = inject(Router);

  online = inject(SyncService).online;
  conflicts = inject(OutboxService).conflicts;
  count = this.pending.count;
  stuck = this.pending.stuck;

  /** One question is asked at once, more of them are shown as a list. */
  decide(): void {
    const [conflict] = this.conflicts();
    if (this.count() === 1) this.conflictService.ask(conflict);
    else this.router.navigate(['/do-wyslania']);
  }
}
