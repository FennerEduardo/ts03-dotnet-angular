import { Component, DestroyRef, inject, signal } from '@angular/core';
import { currentSession, onSessionChange } from './api/auth';
import { SignInComponent } from './sign-in.component';
import { OrderProcessingPanelComponent } from './order-processing-panel.component';

const PANELS = [{ id: 'order-processing', label: "Ejecución de Saga y Manejo de Comandos CQRS en .NET 8 con Angular" }] as const;

/** R-04 (3.7.0): Auth-gated single-panel navigation shell with @defer lazy code-splitting (0 eager 401 calls on load). */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SignInComponent, OrderProcessingPanelComponent],
  template: `
    <app-sign-in />
    @if (signedIn()) {
      <nav aria-label="Aggregates">
        @for (p of panels; track p.id) {
          <button type="button" [attr.aria-current]="active() === p.id ? 'page' : null" (click)="active.set(p.id)">{{ p.label }}</button>
        }
      </nav>
      @switch (active()) {
        @case ('order-processing') { @defer { <app-order-processing-panel /> } }
      }
    }
  `
})
export class AppComponent {
  readonly panels = PANELS;
  readonly signedIn = signal(Boolean(currentSession()));
  readonly active = signal<string>(PANELS[0]?.id ?? '');

  constructor() {
    const unsubscribe = onSessionChange(session => this.signedIn.set(Boolean(session)));
    inject(DestroyRef).onDestroy(unsubscribe);
  }
}
