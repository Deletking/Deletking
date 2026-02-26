import { Routes } from '@angular/router';
import { QrGeneratorComponent } from './components/qr-generator/qr-generator';
import { PricingComponent } from './components/pricing/pricing';
import { PaymentStatusComponent } from './components/payment-status/payment-status';

export const routes: Routes = [
  { path: '', component: QrGeneratorComponent },
  { path: 'pricing', component: PricingComponent },
  { path: 'success', component: PaymentStatusComponent },
  { path: 'pending', component: PaymentStatusComponent },
  { path: 'failure', component: PaymentStatusComponent },
  { path: 'qr-code-gratis', component: QrGeneratorComponent },
  { path: 'qr-code-whatsapp', component: QrGeneratorComponent },
  { path: 'qr-code-wifi', component: QrGeneratorComponent },
  { path: 'qr-code-pix', component: QrGeneratorComponent },
  { path: '**', redirectTo: '' }
];
