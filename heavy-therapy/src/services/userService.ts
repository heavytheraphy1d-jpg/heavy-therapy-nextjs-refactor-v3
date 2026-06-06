import { prisma } from '@/lib/db/prisma';
import { normalizePhone } from '@/utils/normalizePhone';
export async function assertUniqueUser(email:string, phone:string){
  const normalizedPhone = normalizePhone(phone);
  const existing = await prisma.user.findFirst({ where:{ OR:[{ email }, { phone: normalizedPhone }] } });
  if(existing?.email === email) throw new Error('Email sudah terdaftar.');
  if(existing?.phone === normalizedPhone) throw new Error('Nomor telepon sudah terdaftar.');
}
