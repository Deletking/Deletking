import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { v4 as uuidv4 } from 'uuid';

@Injectable({
  providedIn: 'root'
})
export class DeviceTokenService {
  private readonly TOKEN_KEY = 'qr_pro_device_token';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  getDeviceToken(): string {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem(this.TOKEN_KEY);
      if (token) {
        return token;
      }

      const newToken = uuidv4();
      localStorage.setItem(this.TOKEN_KEY, newToken);
      return newToken;
    }
    return '';
  }
}
