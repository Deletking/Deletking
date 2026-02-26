import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { MercadoPagoService } from './mercadopago.service';
import { PaymentStatus } from '@qr-pro/shared';

@Injectable()
export class BillingService {
  private readonly logger = new Logger(BillingService.name);

  constructor(
    private prisma: PrismaService,
    private mpService: MercadoPagoService,
  ) {}

  async handleWebhook(data: any) {
    this.logger.log(`Received webhook: ${JSON.stringify(data)}`);

    // Mercado Pago webhooks can be for many things, we care about payments
    if (data.type === 'payment' || data.action?.startsWith('payment.')) {
      const paymentId = data.data?.id || data.id;
      if (!paymentId) return;

      try {
        const paymentInfo: any = await this.mpService.getPayment(paymentId);
        const deviceToken = paymentInfo.external_reference;
        const status = paymentInfo.status;
        const amount = paymentInfo.transaction_amount;

        if (!deviceToken) return;

        await this.prisma.payment.upsert({
          where: { providerPaymentId: paymentId.toString() },
          create: {
            providerPaymentId: paymentId.toString(),
            deviceToken,
            status,
            amount,
            rawPayload: JSON.stringify(paymentInfo),
          },
          update: {
            status,
            rawPayload: JSON.stringify(paymentInfo),
          },
        });

        if (status === PaymentStatus.APPROVED) {
          const proUntil = new Date();
          proUntil.setDate(proUntil.getDate() + 30);

          await this.prisma.subscription.upsert({
            where: { deviceToken },
            create: {
              deviceToken,
              status: 'pro',
              proUntil,
            },
            update: {
              status: 'pro',
              proUntil,
            },
          });
        }
      } catch (error) {
        this.logger.error(`Error processing payment ${paymentId}: ${error.message}`);
      }
    }
  }

  async getProStatus(deviceToken: string) {
    const sub = await this.prisma.subscription.findUnique({
      where: { deviceToken },
    });

    if (!sub || !sub.proUntil) {
      return { isPro: false, proUntil: null };
    }

    const isPro = sub.status === 'pro' && sub.proUntil > new Date();
    return { isPro, proUntil: sub.proUntil.toISOString() };
  }
}
