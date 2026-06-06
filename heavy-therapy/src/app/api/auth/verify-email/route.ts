import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { emailSchema } from '@/lib/validation/schemas';

export async function POST(req: Request){
  const body = await req.json();
  const email = emailSchema.parse(body.email);
  const token = String(body.token || '');
  const record = await prisma.verificationToken.findFirst({ where:{ identifier:email, token, expires:{ gt:new Date() } } });
  if(!record) return NextResponse.json({ error:'Token tidak valid atau kedaluwarsa.' }, { status:400 });
  await prisma.user.update({ where:{ email }, data:{ emailVerified:new Date() } });
  await prisma.verificationToken.delete({ where:{ token } });
  return NextResponse.json({ ok:true, message:'Email berhasil diverifikasi.' });
}
