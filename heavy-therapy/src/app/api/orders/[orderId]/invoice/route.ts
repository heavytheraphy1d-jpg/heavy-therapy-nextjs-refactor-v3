import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { createInvoicePdfBuffer } from '@/lib/pdf/invoice';
export const runtime = 'nodejs';

export async function GET(_: Request, { params }:{ params:{ orderId:string } }){
  const order = await prisma.order.findUnique({ where:{ orderId: params.orderId }, include:{ shippingAddress:true, items:true, payment:true } });
  if(!order) return NextResponse.json({ error:'Order tidak ditemukan.' }, { status:404 });
  const buffer = await createInvoicePdfBuffer({ orderId: order.orderId, total: order.total, customerName: order.shippingAddress.fullName, items: order.items.map(i=>({ name:i.productName, size:i.size, quantity:i.quantity, price:i.price, subtotal:i.subtotal })) });
  return new NextResponse(buffer, { headers:{ 'Content-Type':'application/pdf', 'Content-Disposition':`attachment; filename="invoice-${order.orderId}.pdf"` } });
}
