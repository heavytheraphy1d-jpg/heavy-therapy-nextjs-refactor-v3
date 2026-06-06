import { prisma } from '@/lib/db/prisma';
import { sendEmail } from '@/lib/email/mailer';
import { sendWhatsApp } from '@/lib/whatsapp/whatsapp';

export async function notifyOrderCreated(input:{ email:string; phone?:string; orderId:string }){
  await Promise.allSettled([
    sendEmail({ to:input.email, subject:`Order ${input.orderId} dibuat`, html:`<p>Order Heavy Therapy kamu berhasil dibuat.</p>` }),
    input.phone ? sendWhatsApp({ to:input.phone, message:`Order Heavy Therapy ${input.orderId} berhasil dibuat.` }) : Promise.resolve()
  ]);
}

export async function createOrderNotification(orderId: string) {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@heavytherapy.local';
  await prisma.notificationLog.create({ data:{ channel:'email', recipient:adminEmail, subject:`Order baru ${orderId}`, message:`Order baru ${orderId} menunggu pembayaran.`, status:'pending' } });
}
