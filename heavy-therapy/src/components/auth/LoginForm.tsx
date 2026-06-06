'use client';
import type React from 'react';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export function LoginForm(){
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrl = params.get('callbackUrl') || '/profile';
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true); setError('');
    const form = new FormData(e.currentTarget);
    const res = await signIn('credentials', { email: String(form.get('email')), password: String(form.get('password')), redirect: false, callbackUrl });
    setLoading(false);
    if (res?.error) return setError('Email atau password salah.');
    router.push(callbackUrl);
  }
  return <form onSubmit={submit} className="heavy-card mx-auto grid max-w-md gap-4 p-6">
    {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
    <Input name="email" label="Email" type="email" required autoComplete="email" />
    <Input name="password" label="Password" type="password" required autoComplete="current-password" />
    <Button type="submit">{loading ? 'Loading...' : 'Login'}</Button>
  </form>;
}
