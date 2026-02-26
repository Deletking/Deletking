import { Controller, Get, Query } from '@nestjs/common';
import { BillingService } from '../billing/billing.service';

@Controller('me')
export class MeController {
  constructor(private billingService: BillingService) {}

  @Get('status')
  async getStatus(@Query('deviceToken') deviceToken: string) {
    if (!deviceToken) {
      return { isPro: false, proUntil: null };
    }
    return this.billingService.getProStatus(deviceToken);
  }
}
