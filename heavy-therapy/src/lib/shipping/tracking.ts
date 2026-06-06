import type { TrackingResult } from '@/types/shipping';
export async function trackShipment(courier:string, trackingNumber:string): Promise<TrackingResult> {
  if(!trackingNumber) return { courier, trackingNumber, status:'Belum ada resi', timeline:[{ time:new Date().toISOString(), status:'Diproses', description:'Pesanan sedang diproses. Nomor resi akan muncul setelah pesanan diserahkan ke kurir.' }] };
  // TODO: ganti mock ini dengan RajaOngkir/BinderByte/AfterShip setelah API key tersedia.
  return { courier, trackingNumber, status:'Dalam Perjalanan', timeline:[{ time:new Date().toISOString(), status:'Dikirim ke Kurir', description:'Paket sudah diserahkan ke kurir.' }] };
}
