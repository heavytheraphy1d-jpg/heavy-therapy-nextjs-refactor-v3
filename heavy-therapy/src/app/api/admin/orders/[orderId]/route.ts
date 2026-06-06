import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guards';
import { prisma } from '@/lib/db/prisma';
import { orderStatusUpdateSchema } from '@/lib/validation/schemas';
import { updateOrderStatus } from '@/services/orderService';

export async function GET(_: Request, { params }: { params: { orderId: string } }) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const order = await prisma.order.findUnique({
    where: { orderId: params.orderId },
    include: {
      user: true,
      items: true,
      shipment: true,
      payment: true,
      shippingAddress: true,
      notifications: true,
      statusHistory: { orderBy: { createdAt: 'desc' } }
    }
  });
  if (!order) return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  return NextResponse.json({ order });
}

export async function PATCH(req: Request, { params }: { params: { orderId: string } }) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = orderStatusUpdateSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const order = await updateOrderStatus({ orderId: params.orderId, status: parsed.data.orderStatus, note: parsed.data.note, adminId: admin.userId });

  if (parsed.data.courier || parsed.data.trackingNumber) {
    await prisma.shipment.upsert({
      where: { orderId: order.id },
      update: { courier: parsed.data.courier, trackingNumber: parsed.data.trackingNumber },
      create: { orderId: order.id, courier: parsed.data.courier, trackingNumber: parsed.data.trackingNumber }
    });
  }

  if (admin.userId) {
    await prisma.adminActivityLog.create({
      data: { adminId: admin.userId, action: 'ORDER_STATUS_UPDATED', entity: 'Order', entityId: order.id, metadata: { orderId: params.orderId, status: parsed.data.orderStatus } }
    });
  }

  return NextResponse.json({ order });
}
