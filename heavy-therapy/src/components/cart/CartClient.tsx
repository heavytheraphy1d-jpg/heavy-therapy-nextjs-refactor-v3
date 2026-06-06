'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/utils/formatCurrency';

export function CartClient(){
  const items = useCartStore(s=>s.items); const remove=useCartStore(s=>s.remove); const updateQty=useCartStore(s=>s.updateQty); const subtotal=useCartStore(s=>s.subtotal());
  if(!items.length) return <div className="heavy-card p-8"><p className="text-zinc-300">Cart masih kosong.</p><Link href="/shop" className="heavy-button heavy-button-primary mt-6">Belanja Sekarang</Link></div>;
  return <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
    <section className="grid gap-4">{items.map(item=>{ const key=`${item.productId}:${item.size}`; return <article key={key} className="heavy-card grid gap-4 p-4 sm:grid-cols-[110px_1fr_auto] sm:items-center">
      <Image src={item.image} alt={item.name} width={180} height={180} className="h-28 w-28 rounded-2xl object-cover" />
      <div><h2 className="font-bold">{item.name}</h2><p className="text-sm text-zinc-400">Size {item.size}</p><p className="mt-2 font-semibold">{formatCurrency(item.price)}</p></div>
      <div className="grid gap-3"><input aria-label="Quantity" type="number" min={1} value={item.quantity} onChange={e=>updateQty(key, Number(e.target.value))} className="w-24"/><button onClick={()=>remove(key)} className="text-left text-sm text-red-200">Remove</button></div>
    </article>})}</section>
    <aside className="heavy-card h-max p-6"><h2 className="mb-4 text-xl font-bold">Cart Summary</h2><div className="flex justify-between text-zinc-300"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div><div className="mt-4 flex justify-between text-lg font-bold"><span>Total sementara</span><span>{formatCurrency(subtotal)}</span></div><Link href="/checkout" className="heavy-button heavy-button-primary mt-6 w-full">Checkout</Link></aside>
  </div>;
}
