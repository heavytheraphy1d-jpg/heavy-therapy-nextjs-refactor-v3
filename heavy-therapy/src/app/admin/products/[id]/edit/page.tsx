import { notFound } from 'next/navigation';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ProductForm } from '@/components/admin/ProductForm';
import { getProductById } from '@/services/productService';

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const product = await getProductById(params.id);
  if (!product) notFound();

  return (
    <main className="grid gap-8 px-[6vw] pb-24 pt-36 lg:grid-cols-[260px_1fr]">
      <AdminSidebar />
      <section>
        <AdminHeader title="Edit Product" />
        <ProductForm product={product} />
      </section>
    </main>
  );
}
