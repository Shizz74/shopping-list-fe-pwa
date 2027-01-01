import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConflictService } from 'src/core/offline/conflict.service';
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

  screenHidden = inject(ConflictService).screenHidden;

  constructor() {
    inject(ConflictService).start();
    inject(SyncService).start();
  }
}
