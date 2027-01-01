import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { LucideChevronLeft } from '@lucide/angular';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CategoryService } from 'src/core/_service/category.service';
import { Category, CategoryFormValue } from 'src/core/interface/category';
import { OutboxService } from 'src/core/offline/outbox.service';
import { showMessage } from '../../shared/show-message';
import { categoryErrorMessage } from '../category-error';
import { CategoryFormComponent } from '../category-form/category-form.component';

/** Adds or edits a category. */
@Component({
  selector: 'app-category-page',
  templateUrl: './category-page.component.html',
  styleUrls: ['../../shared/style/form-page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, CategoryFormComponent, LucideChevronLeft],
})
export class CategoryPageComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private pendingIds = inject(OutboxService).pendingIds;
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  /** Empty for a new category. */
  id = input.required<string>();

  category = signal<Category | undefined>(undefined);
  saving = signal<boolean>(false);
  error = signal<string>('');

  ngOnInit(): void {
    if (!this.id()) return;
    const stored = this.categoryService
      .categories()
      ?.find(({ _id }) => _id === this.id());
    if (stored) {
      this.category.set(stored);
      return;
    }
    this.categoryService.getSpecCat(this.id()).subscribe({
      next: (category) => this.category.set(category),
      error: (error) => this.error.set(categoryErrorMessage(error)),
    });
  }

  save(category: CategoryFormValue): void {
    this.saving.set(true);
    this.error.set('');
    const saved: Observable<string> = this.id()
      ? this.categoryService
          .editCategory(this.id(), category)
          .pipe(map(() => this.id()))
      : this.categoryService.saveCategory(category).pipe(map(({ _id }) => _id));
    saved.subscribe({
      next: (_id) => {
        showMessage(
          this.snackBar,
          this.pendingIds().has(_id)
            ? 'Zapisane na tym urządzeniu. Wyśle się, gdy będzie internet.'
            : 'Zapisano',
        );
        this.goBack();
      },
      error: (error) => {
        this.saving.set(false);
        this.error.set(categoryErrorMessage(error));
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/kategorie']);
  }
}
