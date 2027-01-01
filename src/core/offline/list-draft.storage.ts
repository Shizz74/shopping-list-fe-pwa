import { signal } from '@angular/core';
import { ListChanges } from 'src/core/interface/list';

// Unsaved changes kept on the device, so closing the app doesn't lose them.
// Storage can be full or blocked; autosave still works then, only without a copy.

const PREFIX = 'list-draft-';
const key = (listId: string) => PREFIX + listId;

/** Lists which have unsaved changes. */
export function draftListIds(): string[] {
  try {
    return Object.keys(localStorage)
      .filter((name) => name.startsWith(PREFIX))
      .map((name) => name.slice(PREFIX.length));
  } catch {
    return [];
  }
}

/** Grows with each change of any draft, so screens know when to read them. */
export const draftVersion = signal<number>(0);

// Changed in another browser tab.
window.addEventListener('storage', ({ key: name }) => {
  if (name === null || name.startsWith(PREFIX)) {
    draftVersion.update((version) => version + 1);
  }
});

export function readDraft(listId: string): string | null {
  try {
    return localStorage.getItem(key(listId));
  } catch {
    return null;
  }
}

/** Saves the draft, or removes it when `draft` is null. */
export function writeDraft(listId: string, draft: string | null): void {
  try {
    if (draft === null) localStorage.removeItem(key(listId));
    else localStorage.setItem(key(listId), draft);
  } catch {}
  draftVersion.update((version) => version + 1);
}

export function parseDraft(draft: string | null): ListChanges {
  try {
    const changes = JSON.parse(draft ?? '');
    if (Array.isArray(changes.upsert) && Array.isArray(changes.remove)) {
      return changes;
    }
  } catch {}
  return { upsert: [], remove: [] };
}
