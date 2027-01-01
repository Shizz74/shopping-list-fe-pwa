/** Explains a failed change which can't wait on the device, e.g. a deletion. */
export function failureMessage(
  error: { status?: number },
  otherwise: string,
): string {
  // 504 is how the service worker answers when there is no connection.
  const noConnection =
    !navigator.onLine || error.status === 0 || error.status === 504;
  return noConnection
    ? 'Ta zmiana wymaga internetu. Połącz się i spróbuj ponownie.'
    : otherwise;
}
