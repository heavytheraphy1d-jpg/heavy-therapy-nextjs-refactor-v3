import { ProductCard } from '@/components/product/ProductCard';
import { getCatalogProducts } from '@/features/products/catalog';

export default async function ShopPage() {
  const products = await getCatalogProducts();

  return (
    <main className="px-[6vw] pb-24 pt-36">
      <p className="heavy-eyebrow mb-4">Shop</p>
      <h1 className="heavy-title mb-8 text-6xl">Heavy Therapy Store</h1>
      <div className="mb-8 grid gap-3 md:grid-cols-3">
        <select><option>All categories</option><option>T-Shirt</option><option>Long Sleeve</option></select>
        <select><option>All sizes</option><option>S</option><option>M</option><option>L</option><option>XL</option></select>
        <select><option>Sort default</option><option>Harga terendah</option><option>Harga tertinggi</option></select>
      </div>
      <div className="grid gap-7 md:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
    </main>
  );
}
