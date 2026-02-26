import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { DeviceTokenService } from '../../services/device-token';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pricing-container">
      <h1>Simple Pricing</h1>
      <p>Choose the plan that's right for you</p>

      <div class="plans">
        <div class="plan card">
          <h2>Free</h2>
          <div class="price">$0<span>/forever</span></div>
          <ul>
            <li>✅ Unlimited PNG exports</li>
            <li>✅ All QR types</li>
            <li>❌ SVG export</li>
            <li>❌ Logo overlay</li>
            <li>❌ Ad-supported</li>
          </ul>
          <button disabled>Current Plan</button>
        </div>

        <div class="plan card pro">
          <div class="badge">POPULAR</div>
          <h2>PRO</h2>
          <div class="price">$10<span>/month</span></div>
          <ul>
            <li>✅ Everything in Free</li>
            <li>✅ Unlimited SVG exports</li>
            <li>✅ Logo overlay</li>
            <li>✅ Ad-free experience</li>
            <li>✅ Priority support</li>
          </ul>
          <button (click)="buyPro()" [disabled]="loading">
            {{ loading ? 'Loading...' : 'Go PRO now' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pricing-container { padding: 4rem 2rem; text-align: center; }
    .plans { display: flex; gap: 2rem; justify-content: center; margin-top: 3rem; flex-wrap: wrap; }
    .card { background: white; border: 1px solid #ddd; padding: 2rem; border-radius: 12px; width: 300px; position: relative; }
    .pro { border-color: #007bff; box-shadow: 0 4px 20px rgba(0,123,255,0.1); }
    .badge { position: absolute; top: -12px; right: 20px; background: #007bff; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: bold; }
    .price { font-size: 2.5rem; font-weight: bold; margin: 1.5rem 0; }
    .price span { font-size: 1rem; color: #666; }
    ul { list-style: none; padding: 0; text-align: left; margin: 2rem 0; }
    li { margin-bottom: 0.75rem; }
    button { width: 100%; padding: 0.75rem; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }
    .pro button { background: #007bff; color: white; }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
  `]
})
export class PricingComponent {
  loading = false;

  constructor(
    private apiService: ApiService,
    private deviceTokenService: DeviceTokenService
  ) {}

  buyPro() {
    this.loading = true;
    const deviceToken = this.deviceTokenService.getDeviceToken();
    this.apiService.createPreference({ deviceToken, plan: 'pro_monthly' }).subscribe({
      next: (res: any) => {
        window.location.href = res.initPoint;
      },
      error: (err: any) => {
        alert('Error creating payment preference. Please try again.');
        this.loading = false;
      }
    });
  }
}
