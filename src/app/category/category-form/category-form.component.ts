import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CategoryService } from 'src/core/_service/category.service';
import { ProductService } from 'src/core/_service/product.service';
import { Category, CategoryFormValue } from 'src/core/interface/category';
import { StripComponent } from '../../shared/strip/strip.component';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { firstFreeColor } from '../color-picker/colors';

/** Category fields only. Saving and messages belong to the parent. */
@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styles: '.example { display: flex; align-items: center; min-height: 52px; }',
  styleUrls: ['../../shared/style/form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ColorPickerComponent, StripComponent],
})
export class CategoryFormComponent {
  private categoryService = inject(CategoryService);
  private categories = this.categoryService.categories;
  private products = inject(ProductService).products;

  value = input<Category>();
  submitLabel = input<string>('Zapisz');
  saving = input<boolean>(false);
  submitted = output<CategoryFormValue>();
  cancelled = output<void>();

  form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  private pickedColor = signal<string>('');
  /** Every category needs its own color. */
  takenColors = computed<string[]>(() =>
    (this.categories() ?? [])
      .filter(({ _id }) => _id !== this.value()?._id)
      .map(({ color }) => color),
  );
  /** Until the user picks one, a new category gets a free color. */
  color = computed<string>(
    () =>
      this.pickedColor() ||
      this.value()?.color ||
      firstFreeColor(this.takenColors()),
  );
  examples = computed<string[]>(() => {
    const names = (this.products() ?? [])
      .filter(({ categoryId }) => categoryId?._id === this.value()?._id)
      .map(({ name }) => name);
    return names.length && this.value()
      ? names.slice(0, 2)
      : ['Przykładowy produkt'];
  });

  constructor() {
    // Tells which colors are taken; without internet the copy has to do.
    this.categoryService.fetchCategories().subscribe({ error: () => {} });

    effect(() => {
      this.form.reset({ name: this.value()?.name ?? '' });
      this.pickedColor.set('');
    });
  }

  pickColor(color: string): void {
    this.pickedColor.set(color);
  }

  submit(): void {
    if (this.form.invalid || this.saving()) return;
    const name = this.form.getRawValue().name.trim();
    this.submitted.emit({ name, color: this.color() });
  }
}
