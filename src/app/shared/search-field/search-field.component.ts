import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
} from '@angular/core';
import { LucideSearch, LucideX } from '@lucide/angular';

@Component({
  selector: 'app-search-field',
  template: `
    <svg lucideSearch size="22"></svg>
    <input
      #field
      type="text"
      enterkeyhint="search"
      autocomplete="off"
      [attr.aria-label]="placeholder()"
      [placeholder]="placeholder()"
      [value]="term()"
      (input)="term.set(field.value)"
      (click)="field.select()"
    />
    @if (term()) {
      <button
        type="button"
        class="icon_btn"
        aria-label="Wyczyść"
        (click)="term.set(''); field.focus()"
      >
        <svg lucideX size="22"></svg>
      </button>
    }
  `,
  styleUrls: ['./search-field.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSearch, LucideX],
})
export class SearchFieldComponent {
  term = model<string>('');
  placeholder = input.required<string>();
}
