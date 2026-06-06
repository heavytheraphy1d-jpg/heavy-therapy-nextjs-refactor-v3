'use client';
import type React from 'react';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function EmailVerificationForm(){
  const params=useSearchParams(); const [msg,setMsg]=useState(''); const [err,setErr]=useState('');
  async function request(e: React.FormEvent<HTMLFormElement>){ e.preventDefault(); setErr(''); setMsg(''); const email=new FormData(e.currentTarget).get('email'); const res=await fetch('/api/auth/request-email-verification',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email})}); const data=await res.json(); res.ok?setMsg(data.message):setErr(data.error||'Gagal mengirim email.'); }
  async function verify(){ setErr(''); setMsg(''); const email=params.get('email'); const token=params.get('token'); const res=await fetch('/api/auth/verify-email',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,token})}); const data=await res.json(); res.ok?setMsg(data.message):setErr(data.error||'Gagal verifikasi.'); }
  return <div className="mx-auto grid max-w-md gap-5">{msg&&<p className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">{msg}</p>}{err&&<p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{err}</p>}{params.get('token')?<button onClick={verify} className="heavy-button heavy-button-primary">Verifikasi Email</button>:<form onSubmit={request} className="heavy-card grid gap-4 p-6"><Input name="email" label="Email aktif" type="email" required/><Button type="submit">Kirim Link Verifikasi</Button></form>}</div>;
}
