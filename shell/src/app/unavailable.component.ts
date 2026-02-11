import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-unavailable',
  standalone: true,
  template: `
    <section class="unavailable">
      <h2>{{ title }} is temporarily unavailable</h2>
      <p>
        The remote module failed to load for this tenant context.
        Retry in a few moments or contact your platform administrator.
      </p>
    </section>
  `,
  styles: [
    `
      .unavailable {
        margin: 2rem 0;
        padding: 1rem;
        border: 1px solid #f59e0b;
        border-radius: 8px;
        background: #fff7ed;
      }
    `
  ]
})
export class UnavailableComponent {
  private readonly route = inject(ActivatedRoute);
  readonly title = this.route.snapshot.paramMap.get('module') ?? 'Module';
}
