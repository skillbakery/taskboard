import { Injectable, signal } from '@angular/core';

/** STRUCTURAL ONLY — not security. A demo flag that decides whether management pages open.
 *  Lesson 18 replaces this with real authentication (JWT) and role checks. */
@Injectable({ providedIn: 'root' })
export class AccessService {
  private readonly _canManage = signal(false);
  readonly canManage = this._canManage.asReadonly();

  setCanManage(value: boolean): void {
    this._canManage.set(value);
  }
}
