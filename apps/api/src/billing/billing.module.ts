import { Module } from '@nestjs/common';
import { BillingService } from './billing.service';
import { MercadoPagoService } from './mercadopago.service';
import { PrismaModule } from '../prisma/prisma.module';
import { BillingController } from './billing.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [PrismaModule, ConfigModule],
  controllers: [BillingController],
  providers: [BillingService, MercadoPagoService],
  exports: [BillingService, MercadoPagoService],
})
export class BillingModule {}
