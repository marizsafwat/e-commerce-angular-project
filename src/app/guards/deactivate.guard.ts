import { CanDeactivateFn } from '@angular/router';
import { canComponentDeactivate } from '../auth.deactivate';

export const deactivateGuard: CanDeactivateFn<canComponentDeactivate> = (component, currentRoute, currentState, nextState) => {
  return component.canDeactivate();
};
