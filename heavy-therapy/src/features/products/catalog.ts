import type { Product } from '@/types/product';
import { listProducts, getProductBySlug as getDbProductBySlug } from '@/services/productService';

export const initialProducts: Product[] = [
  { id: 'white-tee', slug: 'heavy-therapy-white-tee', name: 'Heavy Therapy White Tee', price: 120000, color: 'White', category: 'T-Shirt', description: 'Premium white streetwear tee with Heavy Therapy graphic print.', images: ['/assets/products/white-tee.png', '/assets/lookbook/white-worn-1.png'], sizes: ['S', 'M', 'L', 'XL'].map((size) => ({ size: size as any, stock: 10 })), active: true },
  { id: 'black-tee', slug: 'heavy-therapy-black-tee', name: 'Heavy Therapy Black Tee', price: 120000, color: 'Black', category: 'T-Shirt', description: 'Black Heavy Therapy tee with bold street graphic and cinematic editorial look.', images: ['/assets/products/black-tee.png', '/assets/lookbook/black-worn-1.png', '/assets/lookbook/black-worn-2.png'], sizes: ['S', 'M', 'L', 'XL'].map((size) => ({ size: size as any, stock: 10 })), active: true },
  { id: 'long-sleeve', slug: 'heavy-therapy-long-sleeve', name: 'Heavy Therapy Long Sleeve', price: 130000, color: 'Black', category: 'Long Sleeve', description: 'Long sleeve Heavy Therapy piece with vibrant illustrated print.', images: ['/assets/products/longsleeve.png', '/assets/lookbook/longsleeve-worn-1.png'], sizes: ['S', 'M', 'L', 'XL'].map((size) => ({ size: size as any, stock: 8 })), active: true }
];

export function normalizeProduct(product: any): Product {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    color: product.color ?? undefined,
    category: product.category?.name ?? product.category ?? 'Streetwear',
    description: product.description,
    images: product.images?.map((image: any) => image.url ?? image) ?? [],
    sizes: product.variants?.map((variant: any) => ({ id: variant.id, size: variant.size, stock: variant.stock, sku: variant.sku })) ?? product.sizes ?? [],
    active: product.active
  };
}

export function getStaticProductBySlug(slug: string) {
  return initialProducts.find((product) => product.slug === slug);
}

export async function getCatalogProducts() {
  try {
    const products = await listProducts();
    const activeProducts = products.filter((product) => product.active).map(normalizeProduct);
    return activeProducts.length ? activeProducts : initialProducts;
  } catch {
    return initialProducts;
  }
}

export async function getCatalogProductBySlug(slug: string) {
  try {
    const product = await getDbProductBySlug(slug);
    return product ? normalizeProduct(product) : getStaticProductBySlug(slug);
  } catch {
    return getStaticProductBySlug(slug);
  }
}
