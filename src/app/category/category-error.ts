import { failureMessage } from 'src/core/offline/failure-message';

const ERROR_MESSAGES: Record<string, string> = {
  category_exist: 'Kategoria z taką nazwą już istnieje',
  color_exist: 'Kategoria z takim kolorem już istnieje',
};

/** Message for a failed category save, based on the code from the backend. */
export function categoryErrorMessage(error: {
  error?: unknown;
  status?: number;
}): string {
  return (
    ERROR_MESSAGES[String(error.error)] ??
    failureMessage(error, 'Ups, coś poszło nie tak. Spróbuj ponownie później.')
  );
}
