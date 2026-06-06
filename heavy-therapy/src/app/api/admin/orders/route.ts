import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guards';
import { prisma } from '@/lib/db/prisma';

export async function GET(req: Request) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const paymentStatus = searchParams.get('paymentStatus');

  const orders = await prisma.order.findMany({
    where: {
      ...(status ? { orderStatus: status as any } : {}),
      ...(paymentStatus ? { paymentStatus: paymentStatus as any } : {})
    },
    include: {
      user: true,
      items: true,
      shipment: true,
      payment: true,
      shippingAddress: true,
      statusHistory: { orderBy: { createdAt: 'desc' } }
    },
    orderBy: { createdAt: 'desc' }
  });

  return NextResponse.json({ orders });
}
