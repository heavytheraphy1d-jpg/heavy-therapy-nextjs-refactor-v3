'use client';

import type React from 'react';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { slugify } from '@/utils/slugify';

type EditableProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  color?: string | null;
  active: boolean;
  category?: { name: string } | null;
  images?: { url: string }[];
  variants?: { size: string; stock: number; sku?: string | null }[];
};

export function ProductForm({ product }: { product?: EditableProduct }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(product?.name ?? '');
  const sizes = ['S', 'M', 'L', 'XL'];

  const variantMap = useMemo(() => new Map((product?.variants ?? []).map((variant) => [variant.size, variant])), [product]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const f = new FormData(e.currentTarget);
    const payload = {
      name: String(f.get('name')),
      slug: String(f.get('slug')),
      price: Number(f.get('price')),
      description: String(f.get('description')),
      color: String(f.get('color') || ''),
      category: String(f.get('category') || 'Streetwear'),
      active: f.get('active') === 'on',
      images: String(f.get('images') || '')
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      variants: sizes.map((size) => ({
        size,
        stock: Number(f.get(`stock_${size}`) || 0),
        sku: String(f.get(`sku_${size}`) || '')
      }))
    };

    const url = product ? `/api/admin/products/${product.id}` : '/api/admin/products';
    const method = product ? 'PUT' : 'POST';
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setError(typeof data.error === 'string' ? data.error : 'Produk belum valid. Cek slug, harga, gambar, dan stok.');
    router.push('/admin/products');
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="heavy-card grid gap-4 p-6">
      {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
      <Input name="name" label="Nama produk" value={name} onChange={(e) => setName(e.target.value)} required />
      <Input name="slug" label="Slug" defaultValue={product?.slug ?? slugify(name)} required />
      <Input name="price" label="Harga" type="number" defaultValue={product?.price ?? 120000} required />
      <label className="grid gap-2 text-sm text-zinc-300">
        <span>Deskripsi</span>
        <textarea name="description" required defaultValue={product?.description ?? ''} />
      </label>
      <Input name="color" label="Warna" defaultValue={product?.color ?? ''} />
      <Input name="category" label="Kategori" defaultValue={product?.category?.name ?? 'Streetwear'} />
      <label className="grid gap-2 text-sm text-zinc-300">
        <span>Image URLs, satu per baris</span>
        <textarea name="images" placeholder="/assets/products/black-tee.png" defaultValue={(product?.images ?? []).map((img) => img.url).join('\n')} />
      </label>
      <div className="grid gap-3 md:grid-cols-4">
        {sizes.map((size) => {
          const variant = variantMap.get(size);
          return (
            <div key={size} className="rounded-2xl border border-white/10 p-3">
              <p className="mb-2 font-bold">Size {size}</p>
              <Input name={`stock_${size}`} label="Stok" type="number" defaultValue={variant?.stock ?? 0} />
              <Input name={`sku_${size}`} label="SKU" defaultValue={variant?.sku ?? ''} />
            </div>
          );
        })}
      </div>
      <label className="flex items-center gap-3 text-sm text-zinc-300">
        <input name="active" type="checkbox" defaultChecked={product?.active ?? true} className="w-auto" /> Aktif
      </label>
      <Button type="submit">{loading ? 'Saving...' : product ? 'Update Product' : 'Save Product'}</Button>
    </form>
  );
}
