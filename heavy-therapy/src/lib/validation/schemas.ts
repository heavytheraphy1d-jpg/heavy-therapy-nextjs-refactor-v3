import { z } from 'zod';

export const phoneSchema = z.string().min(9).max(18).regex(/^[+0-9][0-9\s-]+$/, 'Nomor telepon tidak valid');
export const emailSchema = z.string().email().toLowerCase().trim();
export const passwordSchema = z.string().min(8, 'Password minimal 8 karakter').max(72);

export const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: emailSchema,
  phone: phoneSchema,
  password: passwordSchema
});

export const loginSchema = z.object({ email: emailSchema, password: z.string().min(1) });

export const phoneVerifySchema = z.object({
  phone: phoneSchema,
  code: z.string().length(6)
});

export const checkoutSchema = z.object({
  fullName: z.string().min(2),
  email: emailSchema,
  phone: phoneSchema,
  address: z.string().min(10),
  province: z.string().min(2),
  city: z.string().min(2),
  district: z.string().min(2),
  postalCode: z.string().min(4),
  note: z.string().max(500).optional().default(''),
  courier: z.string().min(2),
  paymentProvider: z.enum(['midtrans','xendit']).default('midtrans'),
  paymentMethod: z.string().min(2).default('qris'),
  items: z.array(z.object({ productId: z.string(), variantId: z.string().optional(), size: z.string(), quantity: z.number().int().positive() })).min(1)
});

export const productInputSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  price: z.number().int().positive(),
  description: z.string().min(10),
  color: z.string().optional(),
  category: z.string().optional(),
  active: z.boolean().default(true),
  images: z.array(z.string().min(1)).default([]),
  variants: z.array(z.object({ size: z.string().min(1), stock: z.number().int().min(0), sku: z.string().optional() })).min(1)
});

export const orderStatusUpdateSchema = z.object({
  orderStatus: z.enum(['MENUNGGU_PEMBAYARAN','PEMBAYARAN_BERHASIL','DIPROSES','DIKIRIM_KE_KURIR','DALAM_PERJALANAN','SAMPAI_TUJUAN','SELESAI','DIBATALKAN']),
  note: z.string().optional(),
  courier: z.string().optional(),
  trackingNumber: z.string().optional()
});
