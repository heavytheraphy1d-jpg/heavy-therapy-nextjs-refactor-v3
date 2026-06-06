import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { DashboardStats } from '@/components/admin/DashboardStats';

export default function AdminDashboardPage() {
  return (
    <main className="grid gap-8 px-[6vw] pb-24 pt-36 lg:grid-cols-[260px_1fr]">
      <AdminSidebar />
      <section>
        <AdminHeader title="Dashboard" />
        <DashboardStats />
      </section>
    </main>
  );
}
