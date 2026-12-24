import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { canManageGuard } from './can-manage-guard';

describe('canManageGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => canManageGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
