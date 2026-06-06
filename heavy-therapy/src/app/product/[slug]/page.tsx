import { notFound } from 'next/navigation';
import { getCatalogProductBySlug, initialProducts } from '@/features/products/catalog';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductDetail } from '@/components/product/ProductDetail';

export function generateStaticParams() {
  return initialProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getCatalogProductBySlug(params.slug);
  return {
    title: product?.name ? `${product.name} | Heavy Therapy` : 'Product | Heavy Therapy',
    description: product?.description || 'Heavy Therapy product detail',
    openGraph: { title: product?.name, description: product?.description, images: product?.images?.[0] ? [product.images[0]] : [] }
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getCatalogProductBySlug(params.slug);
  if (!product) notFound();
  return <main className="grid gap-10 px-[6vw] pb-24 pt-36 lg:grid-cols-2"><ProductGallery images={product.images} name={product.name} /><ProductDetail product={product} /></main>;
}
