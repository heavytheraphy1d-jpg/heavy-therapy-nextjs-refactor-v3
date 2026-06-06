import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db/prisma';
import { formatCurrency } from '@/utils/formatCurrency';
import { OrderStatusTimeline } from '@/components/orders/OrderStatusTimeline';

export default async function OrderDetailPage({params}:{params:{orderId:string}}){
  const order = await prisma.order.findUnique({ where:{ orderId:params.orderId }, include:{ items:true, shippingAddress:true, shipment:true, payment:true, statusHistory:{ orderBy:{ createdAt:'asc' } } } });
  if(!order) return notFound();
  return <main className="px-[6vw] pb-24 pt-36"><h1 className="heavy-title mb-8 text-5xl">Order {order.orderId}</h1>
    <section className="grid gap-6 lg:grid-cols-[1fr_360px]"><div className="heavy-card p-6"><h2 className="mb-4 text-2xl font-bold">Produk</h2><div className="grid gap-3">{order.items.map(item=><div key={item.id} className="flex justify-between border-b border-white/10 py-3"><span>{item.productName} / {item.size} × {item.quantity}</span><span>{formatCurrency(item.subtotal)}</span></div>)}</div><OrderStatusTimeline history={order.statusHistory as any}/></div><aside className="heavy-card h-max p-6"><h2 className="mb-4 text-2xl font-bold">Ringkasan</h2><p>Total: <b>{formatCurrency(order.total)}</b></p><p>Payment: {order.paymentStatus}</p><p>Status: {order.orderStatus}</p><p>Ekspedisi: {order.shipment?.courier || '-'}</p><p>Resi: {order.shipment?.trackingNumber || 'Belum tersedia'}</p><a className="heavy-button heavy-button-primary mt-8" href={`/api/orders/${order.orderId}/invoice`}>Download Invoice PDF</a></aside></section>
  </main>;
}
