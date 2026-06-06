'use client';
import type React from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function RegisterForm(){
  const router = useRouter();
  const [message,setMessage] = useState('');
  const [error,setError] = useState('');
  const [loading,setLoading] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setError(''); setMessage('');
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch('/api/auth/register', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    const data = await res.json(); setLoading(false);
    if (!res.ok) return setError(typeof data.error === 'string' ? data.error : 'Data register belum valid.');
    setMessage(data.message || 'Akun berhasil dibuat.');
    setTimeout(()=>router.push('/auth/login'), 900);
  }
  return <form onSubmit={submit} className="heavy-card mx-auto grid max-w-md gap-4 p-6">
    {message && <p className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-200">{message}</p>}
    {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
    <Input name="name" label="Nama lengkap" required autoComplete="name" />
    <Input name="email" label="Email aktif" type="email" required autoComplete="email" />
    <Input name="phone" label="Nomor telepon aktif" required autoComplete="tel" placeholder="0856..." />
    <Input name="password" label="Password" type="password" required minLength={8} autoComplete="new-password" />
    <Button type="submit">{loading ? 'Membuat akun...' : 'Register'}</Button>
  </form>;
}
