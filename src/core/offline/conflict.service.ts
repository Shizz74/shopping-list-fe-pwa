import {
  ApplicationRef,
  effect,
  inject,
  Injectable,
  Injector,
  signal,
  untracked,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { NewItem, OutboxService } from './outbox.service';

/** Forms are left alone, so nothing typed there is lost. */
const SCREENS_WITHOUT_FORM = /^\/(listy|produkty|kategorie|do-wyslania|lista-edycja\/.+)$/;

/** Asks what to do with new items the server refused, e.g. for a taken name. */
@Injectable({ providedIn: 'root' })
export class ConflictService {
  private outbox = inject(OutboxService);
  private router = inject(Router);
  private injector = inject(Injector);
  private app = inject(ApplicationRef);

  readonly screenHidden = signal<boolean>(false);
  /** Asked by itself only once; closing the dialog means "later". */
  private asked = new Set<string>();
  private asking = false;

  start(): void {
    effect(
      () => {
        this.outbox.conflicts();
        untracked(() => this.askNext());
      },
      { injector: this.injector },
    );
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) this.askNext();
    });
  }

  async ask(entry: NewItem): Promise<void> {
    if (this.asking) return;
    this.asking = true;
    this.asked.add(entry.item._id);
    try {
      // Rarely needed, so it is not a part of the start of the app.
      const { openConflictDialog } = await import(
        '../../app/shared/conflict-dialog/conflict-dialog.component'
      );
      await openConflictDialog(this.injector, entry);
    } catch (error) {
      console.error(error);
    }
    this.asking = false;
    this.askNext();
  }

  /**
   * Changes stored data while no screen is using it. The screen then opens
   * again with the new data, or the one under `url` opens instead.
   */
  async changeData(change: () => void, url?: string): Promise<void> {
    this.screenHidden.set(true);
    this.app.tick();
    try {
      change();
      if (url) await this.router.navigateByUrl(url, { replaceUrl: true });
    } finally {
      this.screenHidden.set(false);
    }
  }

  /** The answer may turn out wrong too, e.g. the new name is also taken. */
  askAgain(_id: string): void {
    this.asked.delete(_id);
  }

  private askNext(): void {
    if (this.asking || !SCREENS_WITHOUT_FORM.test(this.router.url)) return;
    const entry = this.outbox
      .conflicts()
      .find(({ item }) => !this.asked.has(item._id));
    if (entry) this.ask(entry);
  }
}
