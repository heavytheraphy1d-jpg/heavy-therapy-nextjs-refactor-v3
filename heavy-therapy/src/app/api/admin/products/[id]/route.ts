import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/auth/guards';
import { productInputSchema } from '@/lib/validation/schemas';
import { deleteProduct, getProductById, updateProduct } from '@/services/productService';
import { prisma } from '@/lib/db/prisma';

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const product = await getProductById(params.id);
  if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const parsed = productInputSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const product = await updateProduct(params.id, parsed.data);
  if (admin.userId) {
    await prisma.adminActivityLog.create({
      data: { adminId: admin.userId, action: 'PRODUCT_UPDATED', entity: 'Product', entityId: product.id, metadata: { slug: product.slug } }
    });
  }
  return NextResponse.json({ product });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const admin = await requireAdminSession();
  if (!admin.ok) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await deleteProduct(params.id);
  if (admin.userId) {
    await prisma.adminActivityLog.create({ data: { adminId: admin.userId, action: 'PRODUCT_DELETED', entity: 'Product', entityId: params.id } });
  }
  return NextResponse.json({ ok: true });
}
