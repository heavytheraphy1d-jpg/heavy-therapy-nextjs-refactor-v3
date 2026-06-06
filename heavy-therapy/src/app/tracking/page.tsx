import { TrackingPanel } from '@/components/orders/TrackingPanel';
export default function TrackingPage(){ return <main className="px-[6vw] pb-24 pt-36"><h1 className="heavy-title mb-8 text-6xl">Tracking</h1><form className="mb-6 flex gap-3"><input placeholder="Order ID atau nomor resi"/><button className="heavy-button heavy-button-primary">Track</button></form><TrackingPanel/></main>; }
