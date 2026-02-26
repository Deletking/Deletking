import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QrFormUrlComponent } from '../qr-form-url/qr-form-url';
import { QrFormWhatsappComponent } from '../qr-form-whatsapp/qr-form-whatsapp';
import { QrFormWifiComponent } from '../qr-form-wifi/qr-form-wifi';
import { QrFormPixComponent } from '../qr-form-pix/qr-form-pix';
import { AdSenseComponent } from '../adsense/adsense';
import { QrGeneratorService } from '../../services/qr-generator';
import { QrOptions, ProStatus } from '@qr-pro/shared';
import { ApiService } from '../../services/api';
import { DeviceTokenService } from '../../services/device-token';
import { SeoService } from '../../services/seo';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-qr-generator',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    QrFormUrlComponent,
    QrFormWhatsappComponent,
    QrFormWifiComponent,
    QrFormPixComponent,
    AdSenseComponent,
    RouterLink
  ],
  templateUrl: './qr-generator.html',
  styleUrls: ['./qr-generator.css']
})
export class QrGeneratorComponent implements OnInit {
  activeTab: 'url' | 'whatsapp' | 'wifi' | 'pix' = 'url';
  qrValue: string = '';
  qrDataUrl: string = '';
  isPro: boolean = false;
  showProModal: boolean = false;

  options: QrOptions = {
    size: 300,
    margin: 4,
    errorCorrectionLevel: 'M',
    color: {
      dark: '#000000',
      light: '#ffffff'
    }
  };

  constructor(
    private qrService: QrGeneratorService,
    private apiService: ApiService,
    private deviceTokenService: DeviceTokenService,
    private seoService: SeoService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    this.checkTab();
    this.updateSeo();

    const token = this.deviceTokenService.getDeviceToken();
    if (token) {
      this.apiService.getProStatus(token).subscribe((status: ProStatus) => {
        this.isPro = status.isPro;
      });
    }
    this.updateQr();
  }

  checkTab() {
    if (isPlatformBrowser(this.platformId)) {
      const path = window.location.pathname;
      if (path.includes('whatsapp')) this.activeTab = 'whatsapp';
      else if (path.includes('wifi')) this.activeTab = 'wifi';
      else if (path.includes('pix')) this.activeTab = 'pix';
      else this.activeTab = 'url';
    }
  }

  updateSeo() {
    const titles = {
      url: 'Free QR Code Generator - URL & Text',
      whatsapp: 'WhatsApp QR Code Generator',
      wifi: 'Wi-Fi QR Code Generator',
      pix: 'Pix QR Code Generator'
    };

    this.seoService.updateTags({
      title: titles[this.activeTab],
      description: `Create high quality ${this.activeTab} QR codes for free. Client-side generation, no data sent to server.`
    });

    this.seoService.setFaqSchema([
      { q: 'Is it free?', a: 'Yes, basic QR code generation is 100% free.' },
      { q: 'Do you store my data?', a: 'No, all QR codes are generated directly in your browser.' }
    ]);
  }

  onValueChange(value: string) {
    this.qrValue = value;
    this.updateQr();
  }

  async updateQr() {
    if (this.qrValue) {
      this.qrDataUrl = await this.qrService.generateDataUrl(this.qrValue, this.options);
    } else {
      this.qrDataUrl = '';
    }
  }

  async downloadPng() {
    const link = document.createElement('a');
    link.href = this.qrDataUrl;
    link.download = 'qrcode.png';
    link.click();
  }

  async downloadSvg() {
    if (!this.isPro) {
      this.showProModal = true;
      return;
    }
    const svg = await this.qrService.generateSvg(this.qrValue, this.options);
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qrcode.svg';
    link.click();
    URL.revokeObjectURL(url);
  }

  closeModal() {
    this.showProModal = false;
  }
}
