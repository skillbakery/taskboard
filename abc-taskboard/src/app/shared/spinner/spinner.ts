import { Component, input } from '@angular/core';

@Component({
  selector: 'app-spinner',
  template: `<div class="wrap" role="status" aria-live="polite"><span class="ring"></span>{{ label() }}</div>`,
  styles: `
    .wrap { display: flex; align-items: center; gap: 0.6rem; color: #781c1c; padding: 0.5rem 0; }
    .ring { width: 1.2rem; height: 1.2rem; border: 3px solid #fef1d9; border-top-color: #62151a;
            border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `
})
export class Spinner {
  readonly label = input('Loading…');
}
