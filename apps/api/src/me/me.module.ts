import { Module } from '@nestjs/common';
import { MeController } from './me.controller';
import { BillingModule } from '../billing/billing.module';

@Module({
  imports: [BillingModule],
  controllers: [MeController],
})
export class MeModule {}
