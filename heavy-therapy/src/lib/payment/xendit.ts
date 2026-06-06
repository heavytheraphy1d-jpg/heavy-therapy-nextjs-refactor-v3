import 'server-only';
export async function createXenditInvoice(input:{ orderId:string; amount:number }){
  if(!process.env.XENDIT_SECRET_KEY) return { invoiceId: input.orderId, invoiceUrl: undefined, status:'pending', note:'TODO: set XENDIT_SECRET_KEY untuk invoice asli.' };
  // TODO: panggil Xendit Invoice API dengan secret key dari env.
  return { invoiceId: input.orderId, invoiceUrl: undefined, status:'pending' };
}
