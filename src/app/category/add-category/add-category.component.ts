import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService } from 'src/core/_service/category.service';
import { CategoryFormValue } from 'src/core/interface/category';
import { categoryErrorMessage } from '../category-error';
import { CategoryFormComponent } from '../category-form/category-form.component';
import { OutboxService } from 'src/core/offline/outbox.service';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CategoryFormComponent],
})
export class AddCategoryComponent {
  private categoryService = inject(CategoryService);
  private outbox = inject(OutboxService);
  private router = inject(Router);
  private form = viewChild.required(CategoryFormComponent);

  error = signal<boolean>(false);
  message = signal<string>('');
  alert = signal<boolean>(false);
  saving = signal<boolean>(false);

  save(category: CategoryFormValue) {
    this.saving.set(true);
    this.categoryService.saveCategory(category).subscribe({
      next: ({ _id }) => {
        this.saving.set(false);
        this.form().reset();
        this.showAlert(
          this.outbox.pendingIds().has(_id)
            ? 'Zapisane w telefonie. Wyśle się, gdy będzie internet.'
            : 'Zapisane!',
          false,
        );
      },
      error: (error) => {
        this.saving.set(false);
        this.showAlert(categoryErrorMessage(error), true);
      },
    });
  }

  goBack() {
    this.router.navigate(['/kategorie']);
  }

  private showAlert(message: string, error: boolean) {
    this.message.set(message);
    this.error.set(error);
    this.alert.set(true);
    setTimeout(() => this.alert.set(false), 3000);
  }
}
