import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Shown when there is no data from the server and no copy on the device. */
@Component({
  selector: 'app-load-error',
  template: `
    <div class="table_container">
      <div class="alert alert-danger">
        Nie udało się pobrać danych. Sprawdź połączenie z internetem.
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadErrorComponent {}
