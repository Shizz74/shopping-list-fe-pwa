import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideCheck,
  LucideLoaderCircle,
  LucideMonitor,
  LucideSmartphone,
} from '@lucide/angular';
import { SaveStatus } from 'src/core/interface/save-status';
import { isWide } from 'src/core/wide-screen';

/** Tells whether the changes are on the server or only on this device. */
@Component({
  selector: 'app-save-status',
  templateUrl: './save-status.component.html',
  styleUrls: ['./save-status.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    LucideCheck,
    LucideLoaderCircle,
    LucideMonitor,
    LucideSmartphone,
  ],
  host: { role: 'status', '[class.saved]': "status() === 'saved'" },
})
export class SaveStatusComponent {
  status = input.required<SaveStatus>();
  wide = isWide;
}
