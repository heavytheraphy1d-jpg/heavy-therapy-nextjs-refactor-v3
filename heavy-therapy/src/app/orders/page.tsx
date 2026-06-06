import { getServerSession } from 'next-auth';
import Link from 'next/link';
import { authOptions } from '@/lib/auth/authOptions';
import { prisma } from '@/lib/db/prisma';
import { formatCurrency } from '@/utils/formatCurrency';

export default async function OrdersPage(){
  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id as string | undefined;
  const orders = userId ? await prisma.order.findMany({ where:{ userId }, include:{ items:true, shipment:true }, orderBy:{ createdAt:'desc' } }) : [];
  return <main className="px-[6vw] pb-24 pt-36"><h1 className="heavy-title mb-8 text-6xl">Pesanan Saya</h1><div className="grid gap-4">
    {orders.length ? orders.map(order=><Link href={`/orders/${order.orderId}`} key={order.id} className="heavy-card grid gap-3 p-5 md:grid-cols-4 md:items-center"><div><p className="text-sm text-zinc-400">Order ID</p><p className="font-bold">{order.orderId}</p></div><div><p className="text-sm text-zinc-400">Total</p><p>{formatCurrency(order.total)}</p></div><div><p className="text-sm text-zinc-400">Payment</p><p>{order.paymentStatus}</p></div><div><p className="text-sm text-zinc-400">Status</p><p>{order.orderStatus}</p></div></Link>) : <div className="heavy-card p-8"><p className="text-zinc-300">Belum ada pesanan.</p><Link href="/shop" className="heavy-button heavy-button-primary mt-6">Mulai Belanja</Link></div>}
  </div></main>;
}
