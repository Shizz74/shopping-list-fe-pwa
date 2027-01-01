import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SyncService } from 'src/core/offline/sync.service';
import { MenuComponent } from './menu/menu.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, MenuComponent],
})
export class AppComponent {
  title = 'shopping-list-fe-pwa';

  constructor() {
    inject(SyncService).start();
  }
}
