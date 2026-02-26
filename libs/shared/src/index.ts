import { z } from 'zod';

export const QrOptionsSchema = z.object({
  size: z.number().default(300),
  margin: z.number().default(4),
  errorCorrectionLevel: z.enum(['L', 'M', 'Q', 'H']).default('M'),
  color: z.object({
    dark: z.string().default('#000000'),
    light: z.string().default('#ffffff'),
  }).default({ dark: '#000000', light: '#ffffff' }),
});

export type QrOptions = z.infer<typeof QrOptionsSchema>;

export const CreatePreferenceSchema = z.object({
  deviceToken: z.string().uuid(),
  plan: z.enum(['pro_monthly']),
});

export type CreatePreferenceDto = z.infer<typeof CreatePreferenceSchema>;

export interface ProStatus {
  isPro: boolean;
  proUntil: string | null;
}

export interface PaymentInfo {
  providerPaymentId: string;
  deviceToken: string;
  status: string;
  amount: number;
}

export type WebhookPayload = {
  action: string;
  data: {
    id: string;
  };
};

export enum PaymentStatus {
  APPROVED = 'approved',
  PENDING = 'pending',
  REJECTED = 'rejected',
}
