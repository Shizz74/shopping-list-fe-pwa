import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Color of the category on the left edge of a row. */
@Component({
  selector: 'app-strip',
  template: '',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'strip',
    'aria-hidden': 'true',
    '[class.black]': "color() === '#000000'",
    '[style.background]': "color() || '#6b667a'",
  },
})
export class StripComponent {
  /** null when the category was deleted */
  color = input.required<string | null | undefined>();
}
