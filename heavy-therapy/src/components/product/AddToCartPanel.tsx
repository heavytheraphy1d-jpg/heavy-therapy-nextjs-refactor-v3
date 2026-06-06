'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Product } from '@/types/product';
import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/Button';

export function AddToCartPanel({ product }:{ product: Product }){
  const [size,setSize]=useState(product.sizes[0]?.size || 'M');
  const [qty,setQty]=useState(1);
  const add=useCartStore(s=>s.add); const router=useRouter();
  function addOnly(){ add(product,size,qty); router.push('/cart'); }
  function buyNow(){ add(product,size,qty); router.push('/checkout'); }
  return <div className="my-8 grid gap-5">
    <div><p className="mb-3 text-sm uppercase tracking-[.18em] text-zinc-400">Size</p><div className="flex flex-wrap gap-2">{product.sizes.map(v=><button key={v.size} disabled={v.stock<1} onClick={()=>setSize(v.size)} className={`rounded-full border px-5 py-3 text-sm ${size===v.size?'border-white bg-white text-black':'border-white/15 bg-white/5 text-white'} disabled:cursor-not-allowed disabled:opacity-40`}>{v.size} <span className="text-xs opacity-70">({v.stock})</span></button>)}</div></div>
    <label className="grid max-w-32 gap-2 text-sm text-zinc-300"><span>Quantity</span><input type="number" min={1} value={qty} onChange={e=>setQty(Math.max(1,Number(e.target.value)))} /></label>
    <div className="flex flex-wrap gap-3"><Button type="button" className="cursor-pointer" onClick={addOnly}>Add to Cart</Button><button onClick={buyNow} className="heavy-button heavy-button-ghost">Buy Now</button></div>
  </div>;
}
