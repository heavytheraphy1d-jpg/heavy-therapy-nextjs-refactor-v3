import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { verifyPassword } from '@/lib/auth/password';
import { phoneVerifySchema } from '@/lib/validation/schemas';
import { normalizePhone } from '@/utils/normalizePhone';

export async function POST(req: Request) {
  const parsed = phoneVerifySchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const phone = normalizePhone(parsed.data.phone);
  const otp = await prisma.phoneVerification.findFirst({ where: { phone, verifiedAt: null, expiresAt: { gt: new Date() } }, orderBy: { createdAt: 'desc' } });
  if (!otp) return NextResponse.json({ error: 'OTP tidak ditemukan atau sudah kedaluwarsa.' }, { status: 400 });
  const ok = await verifyPassword(parsed.data.code, otp.codeHash);
  await prisma.phoneVerification.update({ where: { id: otp.id }, data: { attemptCount: { increment: 1 }, verifiedAt: ok ? new Date() : null } });
  if (!ok) return NextResponse.json({ error: 'Kode OTP salah.' }, { status: 400 });
  await prisma.user.updateMany({ where: { phone }, data: { phoneVerifiedAt: new Date() } });
  return NextResponse.json({ ok: true, message: 'Nomor telepon berhasil diverifikasi.' });
}
