import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import {
  LucideSave,
  LucideSaveCheck,
  LucideSaveOff,
  LucideSavePlus,
} from '@lucide/angular';
import { SaveStatus } from 'src/core/interface/save-status';

/** Save button which shows for a moment whether the save succeeded. */
@Component({
  selector: 'app-save-status',
  templateUrl: './save-status.component.html',
  styleUrls: ['./save-status.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideSave, LucideSaveCheck, LucideSaveOff, LucideSavePlus],
})
export class SaveStatusComponent {
  status = input.required<SaveStatus>();
  unsaved = input<boolean>(false);
  save = output<void>();

  message = computed(() => {
    if (this.status() === 'saved') return 'Zapisano';
    if (this.status() === 'failed') return 'Nie udało się zapisać';
    return '';
  });
}
