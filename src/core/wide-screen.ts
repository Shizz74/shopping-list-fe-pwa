import { signal } from '@angular/core';

/** The same width as in styles.scss. */
const query = window.matchMedia?.('(min-width: 1000px)');

/** True on a computer: lists, products and forms are then side by side. */
export const isWide = signal<boolean>(query?.matches ?? false);

query?.addEventListener('change', ({ matches }) => isWide.set(matches));
