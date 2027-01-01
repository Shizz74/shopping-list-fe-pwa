import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
} from '@angular/core';
import { Router } from '@angular/router';
import { ListsService } from 'src/core/_service/lists.service';
import { isWide } from 'src/core/wide-screen';
import { ListTilesComponent } from './list-tiles/list-tiles.component';
import { newestFirst } from './newest-first';

/** On a computer lists are always visible, so it opens the newest one. */
@Component({
  selector: 'app-lists',
  templateUrl: './lists.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ListTilesComponent],
})
export class ListsComponent {
  wide = isWide;

  constructor() {
    const lists = inject(ListsService).lists;
    const router = inject(Router);
    effect(() => {
      const [newest] = newestFirst(lists() ?? []);
      if (this.wide() && newest) {
        router.navigate(['/lista-edycja', newest._id], { replaceUrl: true });
      }
    });
  }
}
