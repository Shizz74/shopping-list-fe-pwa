import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConflictService } from 'src/core/offline/conflict.service';
import { PreloadService } from 'src/core/offline/preload.service';
import { SyncService } from 'src/core/offline/sync.service';
import { isWide } from 'src/core/wide-screen';
import { ListTilesComponent } from './lists/list-tiles/list-tiles.component';
import { MenuComponent } from './menu/menu.component';
import { SyncBarComponent } from './sync-bar/sync-bar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, ListTilesComponent, MenuComponent, SyncBarComponent],
})
export class AppComponent {
  title = 'shopping-list-fe-pwa';

  wide = isWide;
  screenHidden = inject(ConflictService).screenHidden;

  constructor() {
    inject(ConflictService).start();
    inject(SyncService).start();
    inject(PreloadService).start();
  }
}
