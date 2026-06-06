import type { Product } from '@/types/product';
import { formatCurrency } from '@/utils/formatCurrency';
import { AddToCartPanel } from './AddToCartPanel';
export function ProductDetail({product}:{product:Product}){ return <div><p className="heavy-eyebrow mb-4">Product Detail</p><h1 className="heavy-title text-5xl md:text-7xl">{product.name}</h1><p className="mt-5 text-2xl font-bold">{formatCurrency(product.price)}</p><p className="mt-6 leading-8 text-zinc-300">{product.description}</p><AddToCartPanel product={product}/><div className="mt-8 grid gap-3 text-sm text-zinc-300"><p>Material: Premium cotton feel</p><p>Fit: Streetwear regular fit</p><p>Size guide: S, M, L, XL</p></div></div>; }
