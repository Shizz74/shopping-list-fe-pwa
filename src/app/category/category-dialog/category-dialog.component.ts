import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from 'src/core/_service/category.service';
import { Category, CategoryFormValue } from 'src/core/interface/category';
import { ModalComponent } from '../../shared/modal/modal.component';
import { categoryErrorMessage } from '../category-error';
import { CategoryFormComponent } from '../category-form/category-form.component';

/** Adds a category; closes with it, or with nothing if cancelled. */
@Component({
  selector: 'app-category-dialog',
  templateUrl: './category-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalComponent, CategoryFormComponent],
})
export class CategoryDialogComponent {
  private categoryService = inject(CategoryService);
  private dialogRef =
    inject<MatDialogRef<CategoryDialogComponent, Category>>(MatDialogRef);

  saving = signal<boolean>(false);
  error = signal<string>('');

  save(category: CategoryFormValue) {
    this.saving.set(true);
    this.error.set('');
    this.categoryService.saveCategory(category).subscribe({
      next: (savedCategory) => this.dialogRef.close(savedCategory),
      error: (error) => {
        this.saving.set(false);
        this.error.set(categoryErrorMessage(error));
      },
    });
  }
}
