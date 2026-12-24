import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section class="nf">
      <h2>Page not found</h2>
      <p>That address does not exist in TaskBoard.</p>
      <a routerLink="/dashboard">Back to the dashboard</a>
    </section>
  `,
  styles: `.nf { text-align: center; padding: 3rem 1rem; } h2 { color: #781c1c; }`
})
export class NotFound {}
