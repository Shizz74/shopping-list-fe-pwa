/** Sideways by more than about 45 degrees. */
const SIDEWAYS = 0.7;
/** Screen or top edge pointing more than about 25 degrees down. */
const DOWN = -0.4;

/**
 * Tells if the phone is held sideways or pointing down, so nobody reads it.
 * Lying flat with the screen up counts as being read.
 */
export function isPutAside(
  gravity: DeviceMotionEventAcceleration | null,
): boolean {
  const { x, y, z } = gravity ?? {};
  // No sensor, or the browser hides it.
  if (x == null || y == null || z == null) return false;
  const length = Math.hypot(x, y, z);
  if (!length) return false;
  return (
    Math.abs(x) / length > SIDEWAYS || y / length < DOWN || z / length < DOWN
  );
}
