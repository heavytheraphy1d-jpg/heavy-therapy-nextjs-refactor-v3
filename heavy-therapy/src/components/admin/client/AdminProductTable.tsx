'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { formatCurrency } from '@/utils/formatCurrency';

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  price: number;
  active: boolean;
  color?: string | null;
  category?: { name: string } | null;
  variants: { stock: number }[];
};

export function AdminProductTable() {
  const [products, setProducts] = useState<ProductRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  async function loadProducts() {
    setLoading(true);
    const res = await fetch('/api/admin/products', { cache: 'no-store' });
    const data = await res.json();
    setProducts(data.products ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return products.filter((product) => product.name.toLowerCase().includes(q) || product.slug.toLowerCase().includes(q));
  }, [products, query]);

  async function remove(id: string) {
    const confirmed = window.confirm('Hapus produk ini? Tindakan ini tidak bisa dibatalkan.');
    if (!confirmed) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: 'DELETE' });
    if (res.ok) setProducts((items) => items.filter((item) => item.id !== id));
  }

  if (loading) return <div className="heavy-card p-6 text-zinc-400">Loading products...</div>;

  return (
    <div className="heavy-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-white/10 p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Inventory</p>
          <h2 className="text-2xl font-bold">Product Management</h2>
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search product..." className="max-w-sm rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-[0.22em] text-zinc-500">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => {
              const stock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);
              return (
                <tr key={product.id} className="border-t border-white/10">
                  <td className="p-4">
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-xs text-zinc-500">/{product.slug}</p>
                  </td>
                  <td className="p-4 text-zinc-300">{product.category?.name ?? '-'}</td>
                  <td className="p-4">{formatCurrency(product.price)}</td>
                  <td className="p-4">{stock}</td>
                  <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs ${product.active ? 'bg-emerald-500/15 text-emerald-200' : 'bg-zinc-500/15 text-zinc-300'}`}>{product.active ? 'Active' : 'Inactive'}</span></td>
                  <td className="p-4 text-right">
                    <Link className="mr-3 text-zinc-300 hover:text-white" href={`/admin/products/${product.id}/edit`}>Edit</Link>
                    <button onClick={() => remove(product.id)} className="text-red-300 hover:text-red-100">Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
