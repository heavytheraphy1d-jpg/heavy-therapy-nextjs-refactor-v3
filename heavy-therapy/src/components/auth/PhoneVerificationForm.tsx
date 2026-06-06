'use client';
import type React from 'react';
import { useState } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function PhoneVerificationForm(){
  const [msg,setMsg]=useState(''); const [err,setErr]=useState(''); const [loading,setLoading]=useState(false);
  async function requestOtp(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setLoading(true); setErr(''); setMsg(''); const phone = new FormData(e.currentTarget).get('phone'); const res=await fetch('/api/auth/request-phone-otp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone})}); const data=await res.json(); setLoading(false); res.ok?setMsg(data.message):setErr(data.error||'Gagal mengirim OTP'); }
  async function verifyOtp(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setLoading(true); setErr(''); setMsg(''); const form = new FormData(e.currentTarget); const res=await fetch('/api/auth/verify-phone',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(form.entries()))}); const data=await res.json(); setLoading(false); res.ok?setMsg(data.message):setErr(data.error||'OTP tidak valid'); }
  return <div className="grid gap-5">
    {msg && <p className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">{msg}</p>}
    {err && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{err}</p>}
    <form onSubmit={requestOtp} className="heavy-card grid gap-4 p-6"><Input name="phone" label="Nomor telepon" required/><Button type="submit">{loading?'Loading...':'Kirim OTP'}</Button></form>
    <form onSubmit={verifyOtp} className="heavy-card grid gap-4 p-6"><Input name="phone" label="Nomor telepon" required/><Input name="code" label="Kode OTP 6 digit" required maxLength={6}/><Button type="submit">Verifikasi Nomor</Button></form>
  </div>;
}
