import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CategoryFormValue } from 'src/core/interface/category';

/** Category fields only. Saving and messages belong to the parent. */
@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class CategoryFormComponent {
  value = input<CategoryFormValue>();
  submitLabel = input<string>('Zapisz');
  cancelLabel = input<string>('Wróć bez zapisywania');
  saving = input<boolean>(false);
  submitted = output<CategoryFormValue>();
  cancelled = output<void>();

  form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    color: ['', Validators.required],
  });

  constructor() {
    effect(() => this.reset(this.value()));
  }

  submit(): void {
    if (this.form.invalid || this.saving()) return;
    const value = this.form.getRawValue();
    this.submitted.emit({ ...value, name: value.name.trim() });
  }

  reset(value?: CategoryFormValue): void {
    this.form.reset({
      name: value?.name ?? '',
      color: value?.color ?? this.randomColor(),
    });
  }

  /** Every category needs its own color, so suggest one that is likely free. */
  private randomColor(): string {
    const color = Math.floor(Math.random() * 0x1000000);
    return '#' + color.toString(16).padStart(6, '0');
  }
}
