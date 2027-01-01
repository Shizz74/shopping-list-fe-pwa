/** Different enough to tell them apart on a narrow strip. */
export const PALETTE: string[] = [
  '#ff0000', '#ff6b6b', '#c8692b', '#ff9100', '#c9a227', '#ffff00',
  '#c6f04a', '#00ff00', '#2fa35a', '#1fc7a5', '#a1ffff', '#00c8ff',
  '#4d91ff', '#3b5bff', '#b39dff', '#8900ba', '#ffa3fa', '#f75590',
  '#a3826d', '#ffe4a6', '#ffffff', '#a1a1a1', '#6f8fa8', '#000000',
];

/** Bright and readable on the dark background; from 0 to 359 and 25 to 92. */
export function toColor(hue: number, lightness: number): string {
  const light = lightness / 100;
  const strength = 0.85 * Math.min(light, 1 - light);
  const channel = (offset: number) => {
    const k = (offset + hue / 30) % 12;
    const value = light - strength * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(255 * value)
      .toString(16)
      .padStart(2, '0');
  };
  return '#' + channel(0) + channel(8) + channel(4);
}

export function firstFreeColor(taken: string[]): string {
  const free = PALETTE.find((color) => !taken.includes(color));
  if (free) return free;
  let hue = 0;
  while (taken.includes(toColor(hue, 65))) hue += 7;
  return toColor(hue, 65);
}

/** Tells which icon color is visible on this background. */
export function isDark(color: string): boolean {
  const [red, green, blue] = [1, 3, 5].map((start) =>
    parseInt(color.slice(start, start + 2), 16),
  );
  return 0.3 * red + 0.59 * green + 0.11 * blue < 110;
}
