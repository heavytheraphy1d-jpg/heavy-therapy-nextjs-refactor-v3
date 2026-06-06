import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
export default function AdminCustomersPage(){ return <main className="grid gap-8 px-[6vw] pb-24 pt-36 lg:grid-cols-[260px_1fr]"><AdminSidebar/><section><AdminHeader title="Customers"/><div className="heavy-card p-5">Customer list, verification status, order history.</div></section></main>; }
