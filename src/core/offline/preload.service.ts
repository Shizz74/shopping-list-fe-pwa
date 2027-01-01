import { inject, Injectable } from '@angular/core';
import { forkJoin } from 'rxjs';
import { retry } from 'rxjs/operators';
import { CategoryService } from '../_service/category.service';
import { ListsService } from '../_service/lists.service';
import { ProductService } from '../_service/product.service';

const MAX_AGE = 10 * 60 * 1000;

/** Stores all data on the device, also for screens which were not opened yet. */
@Injectable({ providedIn: 'root' })
export class PreloadService {
  private listsService = inject(ListsService);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  private loading = false;
  private loadedAt = 0;

  start(): void {
    window.addEventListener('online', () => this.load());
    // The app can stay in the background for days without a new start.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.load();
    });
    this.load();
  }

  private load(): void {
    const isFresh = Date.now() - this.loadedAt < MAX_AGE;
    if (this.loading || isFresh || !navigator.onLine) return;

    this.loading = true;
    forkJoin([
      this.listsService.fetchLists(),
      this.productService.fetchProducts(),
      this.categoryService.fetchCategories(),
    ])
      .pipe(retry({ count: 3, delay: 10000 }))
      .subscribe({
        next: () => {
          this.loading = false;
          this.loadedAt = Date.now();
        },
        // The next start or return to the app tries again.
        error: () => (this.loading = false),
      });
  }
}
