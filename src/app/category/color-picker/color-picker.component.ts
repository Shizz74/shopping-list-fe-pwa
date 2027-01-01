import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  signal,
} from '@angular/core';
import { LucideCheck, LucideChevronDown } from '@lucide/angular';
import { ColorOption } from 'src/core/interface/category-view';
import { isDark, PALETTE, toColor } from './colors';

/** Ready colors, and two sliders for any other. */
@Component({
  selector: 'app-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideCheck, LucideChevronDown],
})
export class ColorPickerComponent {
  color = model.required<string>();
  /** Colors of other categories. */
  takenColors = input<string[]>([]);

  customOpen = signal<boolean>(false);
  hue = signal<number>(210);
  lightness = signal<number>(60);
  lightnessTrack = computed<string>(() => {
    const colors = [25, 58, 92].map((lightness) => toColor(this.hue(), lightness));
    return `linear-gradient(to right, ${colors.join(', ')})`;
  });
  isDark = isDark;

  /** Free colors first; the picked one may come from outside the palette. */
  options = computed<ColorOption[]>(() => {
    const taken = new Set(this.takenColors());
    const colors = PALETTE.includes(this.color())
      ? PALETTE
      : [this.color(), ...PALETTE];
    return colors
      .filter(Boolean)
      .map((color) => ({
        color,
        taken: taken.has(color) && color !== this.color(),
      }))
      .sort((a, b) => Number(a.taken) - Number(b.taken));
  });

  useCustom(): void {
    this.color.set(toColor(this.hue(), this.lightness()));
  }
}
