import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/product';
import { formatCurrency } from '@/utils/formatCurrency';
export function ProductCard({ product }: { product: Product }){ return <article className="heavy-card group overflow-hidden p-4"><div className="overflow-hidden rounded-3xl"><Image src={product.images[0]} alt={product.name} width={900} height={1100} className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105" /></div><div className="p-3"><p className="mt-4 text-lg font-semibold">{product.name}</p><p className="mt-2 font-bold">{formatCurrency(product.price)}</p><div className="mt-5 flex gap-2"><Link href={`/product/${product.slug}`} className="heavy-button heavy-button-ghost flex-1">Detail</Link><Link href="/cart" className="heavy-button heavy-button-primary flex-1">Add</Link></div></div></article>; }
