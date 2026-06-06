import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/authOptions';
import { prisma } from '@/lib/db/prisma';
import { checkoutSchema } from '@/lib/validation/schemas';
import { generateOrderId } from '@/utils/generateOrderId';
import { createPayment } from '@/services/paymentService';
import { createOrderNotification } from '@/services/notificationService';

export async function POST(req:Request){
  const session = await getServerSession(authOptions);
  if(!session?.user) return NextResponse.json({ error:'Login diperlukan sebelum checkout.' }, { status:401 });
  const userId = (session.user as any).id as string;
  const user = await prisma.user.findUnique({ where:{ id:userId } });
  if(!user?.emailVerified) return NextResponse.json({ error:'Email harus diverifikasi sebelum checkout.' }, { status:403 });
  if(!user?.phoneVerifiedAt) return NextResponse.json({ error:'Nomor telepon harus diverifikasi sebelum checkout.' }, { status:403 });

  const parsed=checkoutSchema.safeParse(await req.json());
  if(!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status:400 });
  const data = parsed.data;

  const products = await prisma.product.findMany({ where:{ id:{ in:data.items.map(i=>i.productId) }, active:true }, include:{ variants:true } });
  let orderItems;
  try {
    orderItems = data.items.map(item=>{
    const product = products.find(p=>p.id===item.productId);
    if(!product) throw new Error(`Produk tidak ditemukan: ${item.productId}`);
    const variant = product.variants.find(v=>v.id===item.variantId || v.size===item.size);
    if(!variant || variant.stock < item.quantity) throw new Error(`Stok tidak cukup untuk ${product.name} size ${item.size}`);
    return { product, variant, quantity:item.quantity, size: variant.size, subtotal: product.price*item.quantity };
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Checkout gagal.' }, { status: 400 });
  }
  const subtotal = orderItems.reduce((sum,item)=>sum+item.subtotal,0);
  const shippingCost = 0;
  const orderId = generateOrderId();

  const order = await prisma.$transaction(async(tx)=>{
    for(const item of orderItems){ await tx.productVariant.update({ where:{ id:item.variant.id }, data:{ stock:{ decrement:item.quantity } } }); }
    const address = await tx.shippingAddress.create({ data:{ fullName:data.fullName, phone:data.phone, address:data.address, province:data.province, city:data.city, district:data.district, postalCode:data.postalCode } });
    const order = await tx.order.create({ data:{ orderId, userId, shippingAddressId:address.id, subtotal, shippingCost, total:subtotal+shippingCost, note:data.note, items:{ create: orderItems.map(i=>({ productId:i.product.id, variantId:i.variant.id, productName:i.product.name, size:i.size, quantity:i.quantity, price:i.product.price, subtotal:i.subtotal })) }, statusHistory:{ create:{ status:'MENUNGGU_PEMBAYARAN', note:'Order dibuat dari checkout website.' } } } });
    await tx.shipment.create({ data:{ orderId:order.id, courier:data.courier } });
    return order;
  });
  const payment = await createPayment({ orderId: order.orderId, amount: order.total, provider: data.paymentProvider, method: data.paymentMethod });
  await prisma.payment.create({ data:{ orderId:order.id, provider:data.paymentProvider, method:data.paymentMethod, externalId:payment.externalId, amount:order.total, status:'pending', rawPayload:payment.rawPayload as any } });
  await createOrderNotification(order.orderId);
  return NextResponse.json({ orderId:order.orderId, payment });
}
