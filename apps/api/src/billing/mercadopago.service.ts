import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MercadoPagoConfig, Preference, Payment } from 'mercadopago';

@Injectable()
export class MercadoPagoService {
  private client: MercadoPagoConfig;

  constructor(private configService: ConfigService) {
    this.client = new MercadoPagoConfig({
      accessToken: this.configService.get<string>('MP_ACCESS_TOKEN') || '',
    });
  }

  async createPreference(deviceToken: string, webBaseUrl: string) {
    const preference = new Preference(this.client);

    const result = await preference.create({
      body: {
        items: [
          {
            id: 'pro_monthly',
            title: 'QR Pro Monthly Subscription',
            quantity: 1,
            unit_price: 10,
            currency_id: 'BRL', // Using BRL for Mercado Pago Brazil as example
          },
        ],
        external_reference: deviceToken,
        back_urls: {
          success: `${webBaseUrl}/success`,
          pending: `${webBaseUrl}/pending`,
          failure: `${webBaseUrl}/failure`,
        },
        auto_return: 'approved',
        notification_url: `${this.configService.get<string>('API_BASE_URL')}/billing/webhook`,
      },
    });

    return {
      initPoint: result.init_point,
      preferenceId: result.id,
    };
  }

  async getPayment(paymentId: string) {
    const payment = new Payment(this.client);
    return await payment.get({ id: paymentId });
  }
}
