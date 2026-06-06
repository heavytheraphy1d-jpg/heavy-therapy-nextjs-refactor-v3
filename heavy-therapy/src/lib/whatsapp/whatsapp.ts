import 'server-only';
export async function sendWhatsApp(input:{ to:string; message:string }){
  if(process.env.WHATSAPP_PROVIDER === 'mock' || !process.env.FONNTE_TOKEN) return { ok:false, provider:'mock', reason:'WhatsApp provider belum dikonfigurasi', input };
  // TODO: panggil Fonnte/Wablas/Meta WhatsApp Cloud API.
  return { ok:true };
}
