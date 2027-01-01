import { ActivatedRouteSnapshot, BaseRouteReuseStrategy } from '@angular/router';

/**
 * Opens a fresh screen for another id, e.g. when the user picks another list
 * next to the open one. The router would only change the address otherwise.
 */
export class RecreateOnParams extends BaseRouteReuseStrategy {
  override shouldReuseRoute(
    future: ActivatedRouteSnapshot,
    current: ActivatedRouteSnapshot,
  ): boolean {
    return (
      super.shouldReuseRoute(future, current) &&
      future.params['id'] === current.params['id']
    );
  }
}
