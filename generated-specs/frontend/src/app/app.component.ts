import { Component } from '@angular/core';
import { SignInComponent } from './sign-in.component';
import { OrderProcessingPanelComponent } from './order-processing-panel.component';

/** The sign-in and the panel of every feature of the service. */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SignInComponent, OrderProcessingPanelComponent],
  template: `
    <app-sign-in />
    <app-order-processing-panel />
  `
})
export class AppComponent {}
