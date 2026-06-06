import { initialProducts } from '@/features/products/catalog';
import { ProductCard } from '@/components/product/ProductCard';
export function FeaturedProducts(){ return <section className="px-[6vw] py-24"><div className="mb-12"><p className="heavy-eyebrow mb-5">Featured Collection</p><h2 className="heavy-title text-5xl md:text-7xl">Premium streetwear drop</h2></div><div className="grid gap-7 md:grid-cols-3">{initialProducts.map((product)=><ProductCard key={product.id} product={product} />)}</div></section>; }
