import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="home">
      <h2>Enterprise SaaS Platform Shell</h2>
      <p>
        This shell resolves tenant runtime configuration, applies white-label theme tokens,
        and composes remote microfrontends via Module Federation.
      </p>
    </section>
  `,
  styles: [
    `
      .home {
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        padding: 1rem;
        background: #ffffff;
      }
    `
  ]
})
export class HomeComponent {}
