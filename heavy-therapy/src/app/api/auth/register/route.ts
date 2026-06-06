import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { hashPassword } from '@/lib/auth/password';
import { registerSchema } from '@/lib/validation/schemas';
import { normalizePhone } from '@/utils/normalizePhone';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') ?? 'local';
  const limited = rateLimit(`register:${ip}`, 5, 60_000);
  if (!limited.ok) return NextResponse.json({ error: 'Terlalu banyak percobaan register. Coba lagi sebentar.' }, { status: 429 });

  const parsed = registerSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const email = parsed.data.email;
  const phone = normalizePhone(parsed.data.phone);
  const existing = await prisma.user.findFirst({ where: { OR: [{ email }, { phone }] } });
  if (existing?.email === email) return NextResponse.json({ error: 'Email sudah terdaftar.' }, { status: 409 });
  if (existing?.phone === phone) return NextResponse.json({ error: 'Nomor telepon sudah terdaftar.' }, { status: 409 });

  const role = await prisma.role.upsert({ where: { name: 'user' }, update: {}, create: { name: 'user' } });
  const user = await prisma.user.create({ data: { name: parsed.data.name, email, phone, passwordHash: await hashPassword(parsed.data.password), roleId: role.id } });
  return NextResponse.json({ ok: true, userId: user.id, message: 'Akun dibuat. Lanjutkan verifikasi email dan nomor telepon sebelum checkout.' }, { status: 201 });
}
