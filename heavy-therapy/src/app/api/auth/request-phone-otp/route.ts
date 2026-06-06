import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { hashPassword } from '@/lib/auth/password';
import { phoneSchema } from '@/lib/validation/schemas';
import { normalizePhone } from '@/utils/normalizePhone';
import { sendWhatsApp } from '@/lib/whatsapp/whatsapp';
import { rateLimit } from '@/lib/rate-limit';

function generateOtp() { return String(Math.floor(100000 + Math.random() * 900000)); }

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = phoneSchema.safeParse(body.phone);
  if (!parsed.success) return NextResponse.json({ error: 'Nomor telepon tidak valid.' }, { status: 400 });
  const phone = normalizePhone(parsed.data);
  const limited = rateLimit(`otp:${phone}`, 3, 10 * 60_000);
  if (!limited.ok) return NextResponse.json({ error: 'Terlalu banyak request OTP. Coba lagi nanti.' }, { status: 429 });

  const code = generateOtp();
  await prisma.phoneVerification.create({ data: { phone, codeHash: await hashPassword(code), expiresAt: new Date(Date.now() + 10 * 60_000) } });
  await sendWhatsApp({ to: phone, message: `Kode verifikasi Heavy Therapy kamu: ${code}. Berlaku 10 menit.` });
  return NextResponse.json({ ok: true, message: 'OTP dikirim jika provider WhatsApp/SMS sudah dikonfigurasi.' });
}
