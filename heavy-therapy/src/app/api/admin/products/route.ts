import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guards';
import { listProducts, createProduct } from '@/services/productService';
import { productInputSchema } from '@/lib/validation/schemas';
import { prisma } from '@/lib/db/prisma';

export async function GET() {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ products: await listProducts() });
}

export async function POST(req: Request) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = productInputSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const product = await createProduct(parsed.data);
  if (admin.userId) {
    await prisma.adminActivityLog.create({
      data: { adminId: admin.userId, action: 'PRODUCT_CREATED', entity: 'Product', entityId: product.id, metadata: { slug: product.slug } }
    });
  }

  return NextResponse.json({ product }, { status: 201 });
}
