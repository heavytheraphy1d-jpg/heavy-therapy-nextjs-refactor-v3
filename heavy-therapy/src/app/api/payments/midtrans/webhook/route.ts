import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { verifyMidtransSignature } from '@/lib/payment/midtrans';

function mapMidtransPaymentStatus(transactionStatus?: string, fraudStatus?: string) {
  if (transactionStatus === 'settlement' || transactionStatus === 'capture') {
    return fraudStatus === 'challenge' ? 'pending' : 'paid';
  }
  if (transactionStatus === 'pending') return 'pending';
  if (transactionStatus === 'expire') return 'expired';
  if (transactionStatus === 'cancel' || transactionStatus === 'deny') return 'cancelled';
  if (transactionStatus === 'refund' || transactionStatus === 'partial_refund') return 'refunded';
  return 'failed';
}

export async function POST(req: Request) {
  const body = await req.json();
  const verified = verifyMidtransSignature(body);
  if (!verified) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });

  const orderId = body.order_id as string;
  const paymentStatus = mapMidtransPaymentStatus(body.transaction_status, body.fraud_status) as any;
  const orderStatus = paymentStatus === 'paid' ? 'PEMBAYARAN_BERHASIL' : paymentStatus === 'cancelled' || paymentStatus === 'expired' || paymentStatus === 'failed' ? 'DIBATALKAN' : 'MENUNGGU_PEMBAYARAN';

  const order = await prisma.order.findUnique({ where: { orderId } });
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });

  await prisma.$transaction([
    prisma.payment.update({ where: { orderId: order.id }, data: { status: paymentStatus, rawPayload: body, paidAt: paymentStatus === 'paid' ? new Date() : undefined } }),
    prisma.order.update({
      where: { id: order.id },
      data: {
        paymentStatus,
        orderStatus: orderStatus as any,
        statusHistory: { create: { status: orderStatus as any, note: `Midtrans webhook: ${body.transaction_status}` } }
      }
    })
  ]);

  return NextResponse.json({ ok: true, orderId, paymentStatus, orderStatus });
}
