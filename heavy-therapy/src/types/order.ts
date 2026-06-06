export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired' | 'cancelled' | 'refunded';
export type OrderStatus = 'MENUNGGU_PEMBAYARAN' | 'PEMBAYARAN_BERHASIL' | 'DIPROSES' | 'DIKIRIM_KE_KURIR' | 'DALAM_PERJALANAN' | 'SAMPAI_TUJUAN' | 'SELESAI' | 'DIBATALKAN';
export type Order = { id: string; orderId: string; total: number; paymentStatus: PaymentStatus; orderStatus: OrderStatus; trackingNumber?: string | null; courier?: string | null; };
