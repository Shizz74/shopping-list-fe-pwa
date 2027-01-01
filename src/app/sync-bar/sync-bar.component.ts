import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ConflictService } from 'src/core/offline/conflict.service';
import { draftCount } from 'src/core/offline/list-draft.storage';
import { OutboxService } from 'src/core/offline/outbox.service';
import { SyncService } from 'src/core/offline/sync.service';

/** Shown above the menu only when something is not on the server yet. */
@Component({
  selector: 'app-sync-bar',
  template: `
    @if (conflicts().length && online()) {
      <button type="button" class="bar conflict" (click)="ask()">
        Wymaga decyzji: {{ conflicts().length }}
      </button>
    } @else if (message()) {
      <div class="bar" role="status">{{ message() }}</div>
    }
  `,
  styleUrls: ['./sync-bar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:online)': 'online.set(true)',
    '(window:offline)': 'online.set(false)',
  },
})
export class SyncBarComponent {
  private outbox = inject(OutboxService);
  private sync = inject(SyncService);
  private conflictService = inject(ConflictService);

  online = signal<boolean>(navigator.onLine);
  conflicts = this.outbox.conflicts;
  message = computed(() => {
    const count = this.outbox.items().length + draftCount();
    const waiting = `czeka na wysłanie: ${count}`;
    if (!this.online()) {
      return count ? `Bez internetu, ${waiting}` : 'Bez internetu';
    }
    // A usual save takes a moment, so only a delayed one is worth a message.
    return this.sync.delayed() && count ? `Serwer nie odpowiada, ${waiting}` : '';
  });

  ask(): void {
    this.conflictService.ask(this.conflicts()[0]);
  }
}
