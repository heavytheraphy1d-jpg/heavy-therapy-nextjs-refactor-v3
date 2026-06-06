import Link from 'next/link';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminProductTable } from '@/components/admin/client/AdminProductTable';

export default function AdminProductsPage() {
  return (
    <main className="grid gap-8 px-[6vw] pb-24 pt-36 lg:grid-cols-[260px_1fr]">
      <AdminSidebar />
      <section>
        <AdminHeader title="Products" />
        <Link href="/admin/products/new" className="heavy-button heavy-button-primary mb-6 inline-flex">New Product</Link>
        <AdminProductTable />
      </section>
    </main>
  );
}
