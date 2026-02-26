import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { BillingService } from './billing.service';
import { MercadoPagoService } from './mercadopago.service';
import type { CreatePreferenceDto } from '@qr-pro/shared';
import { CreatePreferenceSchema } from '@qr-pro/shared';
import { ConfigService } from '@nestjs/config';

@Controller('billing')
export class BillingController {
  constructor(
    private billingService: BillingService,
    private mpService: MercadoPagoService,
    private configService: ConfigService,
  ) {}

  @Post('create-preference')
  async createPreference(@Body() body: CreatePreferenceDto) {
    CreatePreferenceSchema.parse(body);

    const webBaseUrl = this.configService.get<string>('WEB_BASE_URL') || 'http://localhost:4200';
    return this.mpService.createPreference(body.deviceToken, webBaseUrl);
  }

  @Post('webhook')
  @HttpCode(HttpStatus.OK)
  async webhook(@Body() body: any) {
    await this.billingService.handleWebhook(body);
    return { received: true };
  }
}
