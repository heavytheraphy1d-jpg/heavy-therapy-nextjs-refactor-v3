import { createMidtransTransaction } from '@/lib/payment/midtrans';
import { createXenditInvoice } from '@/lib/payment/xendit';

export async function createPayment(input:{ orderId:string; amount:number; provider:'midtrans'|'xendit'; method:string }){
  if(input.provider === 'xendit') {
    const invoice = await createXenditInvoice({ orderId: input.orderId, amount: input.amount });
    return { provider:'xendit', externalId: invoice.invoiceId ?? input.orderId, redirectUrl: invoice.invoiceUrl, rawPayload: invoice };
  }
  const trx = await createMidtransTransaction({ orderId: input.orderId, grossAmount: input.amount, customer: { name:'Heavy Therapy Customer', email:'customer@example.com', phone:'-' } });
  return { provider:'midtrans', externalId: trx.paymentId ?? input.orderId, redirectUrl: trx.redirectUrl, snapToken: trx.snapToken, rawPayload: trx };
}
