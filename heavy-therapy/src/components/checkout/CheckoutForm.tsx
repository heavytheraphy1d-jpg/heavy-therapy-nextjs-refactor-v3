'use client';
import type React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/utils/formatCurrency';

export function CheckoutForm(){
  const router = useRouter(); const items=useCartStore(s=>s.items); const subtotal=useCartStore(s=>s.subtotal()); const clear=useCartStore(s=>s.clear);
  const [loading,setLoading]=useState(false); const [error,setError]=useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setError('');
    const form = new FormData(e.currentTarget); const payload = { ...Object.fromEntries(form.entries()), items };
    const res = await fetch('/api/checkout', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const data = await res.json(); setLoading(false);
    if(!res.ok) return setError(typeof data.error === 'string' ? data.error : 'Checkout belum valid. Periksa data dan verifikasi akun.');
    clear(); router.push(`/orders/${data.orderId}`);
  }
  const fields=[['fullName','Nama lengkap'],['email','Email aktif'],['phone','Nomor telepon aktif'],['address','Alamat lengkap'],['province','Provinsi'],['city','Kota/Kabupaten'],['district','Kecamatan'],['postalCode','Kode pos']];
  return <form onSubmit={submit} className="heavy-card grid gap-4 p-6">
    {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
    {fields.map(([name,label])=><Input key={name} name={name} label={label} placeholder={label} required />)}
    <label className="grid gap-2 text-sm text-zinc-300"><span>Catatan pesanan</span><textarea name="note" placeholder="Catatan pesanan" /></label>
    <label className="grid gap-2 text-sm text-zinc-300"><span>Ekspedisi</span><select name="courier" defaultValue="JNE"><option>JNE</option><option>J&T</option><option>SiCepat</option></select></label>
    <label className="grid gap-2 text-sm text-zinc-300"><span>Payment provider</span><select name="paymentProvider" defaultValue="midtrans"><option value="midtrans">Midtrans</option><option value="xendit">Xendit</option></select></label>
    <label className="grid gap-2 text-sm text-zinc-300"><span>Payment method</span><select name="paymentMethod" defaultValue="qris"><option value="qris">QRIS</option><option value="va">Virtual Account</option><option value="ewallet">E-wallet</option></select></label>
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><p className="text-sm text-zinc-400">Ringkasan</p><p>{items.length} item</p><p className="font-bold">Subtotal: {formatCurrency(subtotal)}</p></div>
    <Button type="submit" disabled={!items.length || loading}>{loading?'Membuat order...':'Create Order'}</Button>
  </form>;
}
