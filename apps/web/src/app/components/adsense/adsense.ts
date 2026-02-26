import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-adsense',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="!isPro" class="ad-placeholder">
      <p>Google AdSense Placeholder</p>
      <small>Ads support our free service</small>
    </div>
    <div *ngIf="isPro" class="ad-disabled">
      <p>Ads disabled for PRO users ✨</p>
    </div>
  `,
  styles: [`
    .ad-placeholder {
      background: #f0f0f0;
      border: 2px dashed #ccc;
      padding: 2rem;
      text-align: center;
      margin: 1rem 0;
      min-height: 100px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .ad-disabled {
      padding: 1rem;
      text-align: center;
      color: #28a745;
      font-weight: bold;
    }
  `]
})
export class AdSenseComponent {
  @Input() isPro: boolean = false;
}
