import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AccessService } from '../services/access-service';

/** Functional guard: allow the route, or redirect to the dashboard. Replaced in Lab 18. */
export const canManageGuard: CanActivateFn = () => {
  const access = inject(AccessService);
  const router = inject(Router);
  return access.canManage() ? true : router.createUrlTree(['/dashboard']);
};
