import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/db/prisma';
import { emailSchema } from '@/lib/validation/schemas';
import { sendEmail } from '@/lib/email/mailer';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: Request){
  const body = await req.json();
  const email = emailSchema.parse(body.email);
  const limited = rateLimit(`email-verify:${email}`, 3, 10*60_000);
  if(!limited.ok) return NextResponse.json({ error:'Terlalu banyak request verifikasi email.' }, { status:429 });
  const user = await prisma.user.findUnique({ where:{ email } });
  if(!user) return NextResponse.json({ error:'Email belum terdaftar.' }, { status:404 });
  const token = crypto.randomBytes(32).toString('hex');
  await prisma.verificationToken.create({ data:{ identifier:email, token, expires:new Date(Date.now()+1000*60*60) } });
  const url = `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/verify-email?token=${token}&email=${encodeURIComponent(email)}`;
  await sendEmail({ to:email, subject:'Verifikasi email Heavy Therapy', html:`<p>Klik link berikut untuk verifikasi email Heavy Therapy:</p><p><a href="${url}">${url}</a></p>` });
  return NextResponse.json({ ok:true, message:'Email verifikasi dikirim jika email provider sudah dikonfigurasi.' });
}
