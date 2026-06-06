import 'server-only';
import crypto from 'crypto';
export async function createMidtransTransaction(input:{ orderId:string; grossAmount:number; customer:{ name:string; email:string; phone:string } }){
  if(!process.env.MIDTRANS_SERVER_KEY) return { paymentId: input.orderId, status: 'pending', redirectUrl: undefined, snapToken: undefined, note: 'TODO: set MIDTRANS_SERVER_KEY untuk transaksi asli.' };
  // TODO: panggil Midtrans Snap API dengan server key dari env. Jangan expose key ke frontend.
  return { paymentId: input.orderId, status: 'pending' };
}
export function verifyMidtransSignature(payload:{ order_id:string; status_code:string; gross_amount:string; signature_key:string }){
  const serverKey = process.env.MIDTRANS_SERVER_KEY || '';
  const raw = `${payload.order_id}${payload.status_code}${payload.gross_amount}${serverKey}`;
  const signature = crypto.createHash('sha512').update(raw).digest('hex');
  return signature === payload.signature_key;
}
