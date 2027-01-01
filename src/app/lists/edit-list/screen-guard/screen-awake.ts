/** Keeps the screen of the phone on. Without support it just does nothing. */
export class ScreenAwake {
  private wanted = false;
  private requesting = false;
  private lock: WakeLockSentinel | null = null;

  /** Can be called often. The browser drops the lock when the app is hidden. */
  async keepOn(): Promise<void> {
    this.wanted = true;
    if (this.requesting || (this.lock && !this.lock.released)) return;
    if (!('wakeLock' in navigator)) return;
    this.requesting = true;
    try {
      this.lock = await navigator.wakeLock.request('screen');
      // The list may have been closed in the meantime.
      if (!this.wanted) this.allowSleep();
    } catch {
      // Refused, e.g. when the battery is low.
    } finally {
      this.requesting = false;
    }
  }

  allowSleep(): void {
    this.wanted = false;
    this.lock?.release().catch(() => {});
    this.lock = null;
  }
}
