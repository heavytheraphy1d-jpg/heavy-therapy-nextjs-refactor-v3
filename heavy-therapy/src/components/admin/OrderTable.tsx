'use client';

import { useEffect, useMemo, useState } from 'react';
import { formatCurrency } from '@/utils/formatCurrency';

type OrderRow = {
  id: string;
  orderId: string;
  total: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
  user?: { name?: string | null; email?: string | null } | null;
  shipment?: { courier?: string | null; trackingNumber?: string | null } | null;
};

const statuses = ['ALL', 'MENUNGGU_PEMBAYARAN', 'PEMBAYARAN_BERHASIL', 'DIPROSES', 'DIKIRIM_KE_KURIR', 'DALAM_PERJALANAN', 'SAMPAI_TUJUAN', 'SELESAI', 'DIBATALKAN'];

export function OrderTable() {
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('ALL');

  async function loadOrders() {
    setLoading(true);
    const query = status === 'ALL' ? '' : `?status=${status}`;
    const res = await fetch(`/api/admin/orders${query}`, { cache: 'no-store' });
    const data = await res.json();
    setOrders(data.orders ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadOrders();
  }, [status]);

  const revenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);

  if (loading) return <div className="heavy-card p-6 text-zinc-400">Loading orders...</div>;

  return (
    <div className="heavy-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-white/10 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Order Management</p>
          <h2 className="text-2xl font-bold">{orders.length} Orders · {formatCurrency(revenue)}</h2>
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-full border border-white/10 bg-black px-4 py-3 text-sm">
          {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-[0.22em] text-zinc-500">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Status</th>
              <th className="p-4">Shipment</th>
              <th className="p-4">Total</th>
              <th className="p-4">Created</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-white/10">
                <td className="p-4 font-semibold">{order.orderId}</td>
                <td className="p-4"><p>{order.user?.name ?? '-'}</p><p className="text-xs text-zinc-500">{order.user?.email}</p></td>
                <td className="p-4"><span className="rounded-full bg-white/10 px-3 py-1 text-xs">{order.paymentStatus}</span></td>
                <td className="p-4 text-zinc-300">{order.orderStatus}</td>
                <td className="p-4 text-zinc-300">{order.shipment?.courier ?? '-'} {order.shipment?.trackingNumber ? `· ${order.shipment.trackingNumber}` : ''}</td>
                <td className="p-4">{formatCurrency(order.total)}</td>
                <td className="p-4 text-zinc-500">{new Date(order.createdAt).toLocaleDateString('id-ID')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
