import { failureMessage } from 'src/core/offline/failure-message';

/** Message for a failed product save, based on the code from the backend. */
export function productErrorMessage(error: {
  error?: unknown;
  status?: number;
}): string {
  return error.error === 'product_exist'
    ? 'Produkt z taką nazwą już istnieje'
    : failureMessage(
        error,
        'Ups, coś poszło nie tak. Spróbuj ponownie później.',
      );
}
