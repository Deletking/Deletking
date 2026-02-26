import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment-status',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="status-container">
      <div class="status-card" [ngClass]="status">
        <div class="icon">{{ icon }}</div>
        <h1>{{ title }}</h1>
        <p>{{ message }}</p>
        <a routerLink="/" class="btn-primary">Return to Generator</a>
      </div>
    </div>
  `,
  styles: [`
    .status-container { display: flex; align-items: center; justify-content: center; min-height: 60vh; padding: 2rem; }
    .status-card { text-align: center; padding: 3rem; border-radius: 12px; background: white; box-shadow: 0 4px 12px rgba(0,0,0,0.1); max-width: 500px; width: 100%; }
    .icon { font-size: 4rem; margin-bottom: 1rem; }
    .success { border-top: 6px solid #28a745; }
    .pending { border-top: 6px solid #ffc107; }
    .failure { border-top: 6px solid #dc3545; }
    .btn-primary { display: inline-block; margin-top: 2rem; padding: 0.75rem 1.5rem; background: #007bff; color: white; text-decoration: none; border-radius: 6px; }
  `]
})
export class PaymentStatusComponent implements OnInit {
  status: 'success' | 'pending' | 'failure' = 'success';
  title = '';
  message = '';
  icon = '';

  constructor(
    private route: ActivatedRoute,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    let path = '';
    if (isPlatformBrowser(this.platformId)) {
      path = window.location.pathname;
    }

    if (path.includes('success')) {
      this.status = 'success';
      this.title = 'Payment Successful!';
      this.message = 'Thank you for subscribing to PRO. Your account has been upgraded.';
      this.icon = '✅';
    } else if (path.includes('pending')) {
      this.status = 'pending';
      this.title = 'Payment Pending';
      this.message = 'Your payment is being processed. We will upgrade your account once it is approved.';
      this.icon = '⏳';
    } else {
      this.status = 'failure';
      this.title = 'Payment Failed';
      this.message = 'Something went wrong with your payment. Please try again.';
      this.icon = '❌';
    }
  }
}
