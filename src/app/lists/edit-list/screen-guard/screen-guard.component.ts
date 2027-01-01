import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  NgZone,
  signal,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LucideLock } from '@lucide/angular';
import { isPutAside } from './phone-position';
import { ScreenAwake } from './screen-awake';

const DIM_AFTER = 15000;
/** Then a forgotten phone may turn off its screen, to save the battery. */
const SLEEP_AFTER = 5 * 60000;
/** Shorter moves are not taken as putting the phone aside. */
const PUT_ASIDE_TIME = 1000;
const DOUBLE_TAP_TIME = 400;
const DOUBLE_TAP_DISTANCE = 50;

/**
 * Keeps the screen on while shopping. When the user looks for products instead
 * of the phone, it covers the list, so accidental taps do nothing.
 */
@Component({
  selector: 'app-screen-guard',
  templateUrl: './screen-guard.component.html',
  styleUrls: ['./screen-guard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideLock],
  // A popover covers everything, also the menu and the "undo" bar.
  host: { popover: 'manual', '(click)': 'onTap($event)' },
})
export class ScreenGuardComponent {
  /** Off while the user picks products from the catalog. */
  enabled = input<boolean>(true);

  private dialog = inject(MatDialog);
  private screen = new ScreenAwake();
  private dimmed = signal<boolean>(false);
  private dimTimer?: ReturnType<typeof setTimeout>;
  private sleepTimer?: ReturnType<typeof setTimeout>;
  private lastTap?: MouseEvent;
  private putAsideSince: number | null = null;
  /** Dims only once until the phone is in front of the user again. */
  private dimmedByPosition = true;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    effect(() => host.togglePopover(this.dimmed()));

    const listeners = new AbortController();
    const options = { signal: listeners.signal, capture: true, passive: true };
    // The position is reported 60 times per second.
    inject(NgZone).runOutsideAngular(() => {
      for (const event of ['pointerdown', 'scroll', 'input']) {
        document.addEventListener(event, () => this.onActivity(), options);
      }
      document.addEventListener(
        'visibilitychange',
        () => {
          if (document.visibilityState === 'visible') this.undim();
        },
        options,
      );
      window.addEventListener('devicemotion', (e) => this.onMotion(e), options);
      this.onActivity();
    });

    inject(DestroyRef).onDestroy(() => {
      listeners.abort();
      clearTimeout(this.dimTimer);
      clearTimeout(this.sleepTimer);
      this.screen.allowSleep();
    });
  }

  dim(): void {
    if (!this.enabled() || this.dialog.openDialogs.length) return;
    clearTimeout(this.dimTimer);
    this.lastTap = undefined;
    this.dimmed.set(true);
  }

  private undim(): void {
    this.dimmed.set(false);
    this.onActivity();
  }

  protected onTap(tap: MouseEvent): void {
    const last = this.lastTap;
    this.lastTap = tap;
    if (!last || tap.timeStamp - last.timeStamp > DOUBLE_TAP_TIME) return;
    const distance = Math.hypot(tap.x - last.x, tap.y - last.y);
    if (distance <= DOUBLE_TAP_DISTANCE) this.undim();
  }

  private onActivity(): void {
    // Accidental taps don't count.
    if (this.dimmed()) return;
    this.screen.keepOn();
    clearTimeout(this.dimTimer);
    this.dimTimer = setTimeout(() => this.dim(), DIM_AFTER);
    clearTimeout(this.sleepTimer);
    this.sleepTimer = setTimeout(() => this.screen.allowSleep(), SLEEP_AFTER);
  }

  private onMotion({ accelerationIncludingGravity, timeStamp }: DeviceMotionEvent) {
    if (!isPutAside(accelerationIncludingGravity)) {
      this.putAsideSince = null;
      this.dimmedByPosition = false;
      return;
    }
    this.putAsideSince ??= timeStamp;
    if (this.dimmedByPosition) return;
    if (timeStamp - this.putAsideSince < PUT_ASIDE_TIME) return;
    this.dimmedByPosition = true;
    this.dim();
  }
}
