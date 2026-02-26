import { Injectable } from '@angular/core';
import * as QRCode from 'qrcode';
import { QrOptions } from '@qr-pro/shared';

@Injectable({
  providedIn: 'root'
})
export class QrGeneratorService {
  async generateDataUrl(data: string, options: QrOptions): Promise<string> {
    return QRCode.toDataURL(data, {
      width: options.size,
      margin: options.margin,
      errorCorrectionLevel: options.errorCorrectionLevel,
      color: {
        dark: options.color.dark,
        light: options.color.light,
      }
    });
  }

  async generateSvg(data: string, options: QrOptions): Promise<string> {
    return QRCode.toString(data, {
      type: 'svg',
      width: options.size,
      margin: options.margin,
      errorCorrectionLevel: options.errorCorrectionLevel,
      color: {
        dark: options.color.dark,
        light: options.color.light,
      }
    });
  }
}
