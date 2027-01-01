import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CategoryService } from 'src/core/_service/category.service';
import { Category } from 'src/core/interface/category';
import { ProductFormValue } from 'src/core/interface/product';
import { CategoryDialogComponent } from '../../category/category-dialog/category-dialog.component';

/** Product fields only. Saving and messages belong to the parent. */
@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['../../shared/style/form.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
})
export class ProductFormComponent {
  value = input<Partial<ProductFormValue>>();
  submitLabel = input<string>('Zapisz');
  saving = input<boolean>(false);
  submitted = output<ProductFormValue>();
  cancelled = output<void>();

  private dialog = inject(MatDialog);
  private categoryService = inject(CategoryService);
  /** The copy from the device until the server answers */
  categories = signal<Category[] | null>(this.categoryService.categories());
  sortedCategories = computed<Category[]>(() =>
    [...(this.categories() ?? [])].sort((a, b) =>
      a.name.localeCompare(b.name, 'pl'),
    ),
  );
  /** The copy may lack new categories, so it can't tell which were deleted. */
  private categoriesCurrent = false;

  form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    categoryId: ['', Validators.required],
    unit: ['sztuk', Validators.required],
  });

  constructor() {
    this.categoryService
      .fetchCategories()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (categories) => {
          this.categories.set(categories);
          this.categoriesCurrent = true;
          this.dropDeletedCategory();
        },
        error: () => {}, // The copy from the device stays, if there is one.
      });

    effect(() => {
      const { name, categoryId, unit } = this.value() ?? {};
      this.form.reset({
        name: name ?? '',
        categoryId: categoryId ?? '',
        unit: unit ?? 'sztuk',
      });
      untracked(() => this.dropDeletedCategory());
    });
  }

  /** A product can still point to a category which no longer exists. */
  private dropDeletedCategory(): void {
    if (!this.categoriesCurrent) return;
    const categories = this.categories();
    const { categoryId } = this.form.controls;
    if (categories && !categories.some(({ _id }) => _id === categoryId.value)) {
      categoryId.setValue('');
    }
  }

  submit(): void {
    if (this.form.invalid || this.saving()) return;
    const value = this.form.getRawValue();
    this.submitted.emit({ ...value, name: value.name.trim() });
  }

  /** Adds a category without losing what is already typed here. */
  openNewCategory(): void {
    this.dialog
      .open<CategoryDialogComponent, void, Category>(CategoryDialogComponent, {
        width: '400px',
        panelClass: 'form_dialog',
      })
      .afterClosed()
      .subscribe((category) => {
        if (!category) return;
        this.categories.update((categories) => [
          ...(categories ?? []),
          category,
        ]);
        this.form.controls.categoryId.setValue(category._id);
      });
  }
}
