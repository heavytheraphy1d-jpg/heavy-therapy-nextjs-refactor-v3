import 'server-only';
export async function sendEmail(input:{ to:string; subject:string; html:string }){
  if(!process.env.RESEND_API_KEY) return { ok:false, provider:'mock', reason:'RESEND_API_KEY belum diisi', input };
  // TODO: aktifkan Resend/SendGrid/Nodemailer sesuai EMAIL_PROVIDER.
  return { ok:true, provider:process.env.EMAIL_PROVIDER || 'resend' };
}
