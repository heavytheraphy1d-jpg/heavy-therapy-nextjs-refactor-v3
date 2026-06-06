import { AdminHeader } from '@/components/admin/AdminHeader';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
export default function AdminSettingsPage(){ return <main className="grid gap-8 px-[6vw] pb-24 pt-36 lg:grid-cols-[260px_1fr]"><AdminSidebar/><section><AdminHeader title="Settings"/><div className="heavy-card p-5">Payment, notification, shipping, SEO settings.</div></section></main>; }
