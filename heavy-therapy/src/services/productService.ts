import { prisma } from '@/lib/db/prisma';
import { productInputSchema } from '@/lib/validation/schemas';
import type { z } from 'zod';

export type ProductInput = z.infer<typeof productInputSchema>;

function categorySlug(name: string) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export async function listProducts() {
  return prisma.product.findMany({
    include: { images: { orderBy: { sort: 'asc' } }, variants: { orderBy: { size: 'asc' } }, category: true },
    orderBy: { createdAt: 'desc' }
  });
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: { images: { orderBy: { sort: 'asc' } }, variants: { orderBy: { size: 'asc' } }, category: true }
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { images: { orderBy: { sort: 'asc' } }, variants: { orderBy: { size: 'asc' } }, category: true }
  });
}

export async function createProduct(input: ProductInput) {
  const data = productInputSchema.parse(input);
  const category = data.category
    ? await prisma.category.upsert({
        where: { slug: categorySlug(data.category) },
        update: { name: data.category },
        create: { name: data.category, slug: categorySlug(data.category) }
      })
    : null;

  return prisma.product.create({
    data: {
      name: data.name,
      slug: data.slug,
      price: data.price,
      description: data.description,
      color: data.color,
      active: data.active,
      categoryId: category?.id,
      images: { create: data.images.map((url, idx) => ({ url, alt: data.name, sort: idx })) },
      variants: { create: data.variants.map((v) => ({ size: v.size, stock: v.stock, sku: v.sku })) }
    },
    include: { images: true, variants: true, category: true }
  });
}

export async function updateProduct(id: string, input: ProductInput) {
  const data = productInputSchema.parse(input);
  const category = data.category
    ? await prisma.category.upsert({
        where: { slug: categorySlug(data.category) },
        update: { name: data.category },
        create: { name: data.category, slug: categorySlug(data.category) }
      })
    : null;

  return prisma.$transaction(async (tx) => {
    await tx.productImage.deleteMany({ where: { productId: id } });

    await tx.product.update({
      where: { id },
      data: {
        name: data.name,
        slug: data.slug,
        price: data.price,
        description: data.description,
        color: data.color,
        active: data.active,
        categoryId: category?.id,
        images: { create: data.images.map((url, idx) => ({ url, alt: data.name, sort: idx })) }
      }
    });

    for (const variant of data.variants) {
      await tx.productVariant.upsert({
        where: { productId_size: { productId: id, size: variant.size } },
        update: { stock: variant.stock, sku: variant.sku },
        create: { productId: id, size: variant.size, stock: variant.stock, sku: variant.sku }
      });
    }

    return tx.product.findUniqueOrThrow({
      where: { id },
      include: { images: true, variants: true, category: true }
    });
  });
}

export async function deleteProduct(id: string) {
  // Soft delete menjaga histori OrderItem tetap aman untuk invoice dan laporan.
  return prisma.product.update({ where: { id }, data: { active: false } });
}
