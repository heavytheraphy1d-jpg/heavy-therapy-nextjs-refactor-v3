import { prisma } from '@/lib/db/prisma';
import { formatCurrency } from '@/utils/formatCurrency';

export async function DashboardStats() {
  const [totalOrder, revenue, orderPending, orderPaid, diproses, dikirim, activeProducts, lowStock] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true }, where: { paymentStatus: 'paid' } }),
    prisma.order.count({ where: { paymentStatus: 'pending' } }),
    prisma.order.count({ where: { paymentStatus: 'paid' } }),
    prisma.order.count({ where: { orderStatus: 'DIPROSES' } }),
    prisma.order.count({ where: { orderStatus: { in: ['DIKIRIM_KE_KURIR', 'DALAM_PERJALANAN'] } } }),
    prisma.product.count({ where: { active: true } }),
    prisma.productVariant.count({ where: { stock: { lte: 3 } } })
  ]);

  const stats = [
    { label: 'Total order', value: totalOrder },
    { label: 'Total revenue', value: formatCurrency(revenue._sum.total ?? 0) },
    { label: 'Order pending', value: orderPending },
    { label: 'Order paid', value: orderPaid },
    { label: 'Diproses', value: diproses },
    { label: 'Dikirim', value: dikirim },
    { label: 'Produk aktif', value: activeProducts },
    { label: 'Stok rendah', value: lowStock }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="heavy-card p-5">
          <p className="text-sm text-zinc-400">{stat.label}</p>
          <p className="mt-3 text-3xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
