import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from 'src/core/_service/category.service';
import { CategoryFormValue } from 'src/core/interface/category';
import { categoryErrorMessage } from '../category-error';
import { CategoryFormComponent } from '../category-form/category-form.component';

@Component({
  selector: 'app-edit-category',
  templateUrl: './edit-category.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CategoryFormComponent],
})
export class EditCategoryComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private router = inject(Router);
  private id: string = inject(ActivatedRoute).snapshot.params['id'];

  category = signal<CategoryFormValue | undefined>(undefined);
  error = signal<boolean>(false);
  message = signal<string>('');
  alert = signal<boolean>(false);
  saving = signal<boolean>(false);

  ngOnInit(): void {
    this.categoryService.getSpecCat(this.id).subscribe({
      next: (category) => this.category.set(category),
      error: (error) => this.showAlert(categoryErrorMessage(error), true),
    });
  }

  save(category: CategoryFormValue) {
    this.saving.set(true);
    this.categoryService.editCategory(this.id, category).subscribe({
      next: () => {
        this.showAlert('Zapisane!', false);
        setTimeout(() => this.goBack(), 3000);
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
