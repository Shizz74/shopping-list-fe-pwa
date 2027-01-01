import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { LucideLayoutGrid, LucideList } from '@lucide/angular';
import { filter, map } from 'rxjs/operators';

/** At the bottom on a phone, below the lists on a computer. */
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LucideLayoutGrid, LucideList],
})
export class MenuComponent {
  inCatalog = toSignal<boolean, boolean>(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(({ urlAfterRedirects }) => /produkt|kategori/.test(urlAfterRedirects)),
    ),
    { initialValue: false },
  );
}
