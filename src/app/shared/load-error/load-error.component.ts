import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Shown when there is no data from the server and no copy on the device. */
@Component({
  selector: 'app-load-error',
  template: `
    <p class="alert" role="alert">
      Nie udało się pobrać danych. Sprawdź połączenie z internetem.
    </p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadErrorComponent {}
