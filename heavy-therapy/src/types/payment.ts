export type PaymentProvider = 'midtrans' | 'xendit' | 'manual';
export type PaymentCreateResult = { paymentId:string; redirectUrl?:string; snapToken?:string; status:string };
