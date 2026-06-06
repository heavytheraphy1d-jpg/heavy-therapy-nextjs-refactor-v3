'use client';
import { signIn } from 'next-auth/react';
export function GoogleLoginButton(){ return <button onClick={()=>signIn('google',{callbackUrl:'/profile'})} className="heavy-button heavy-button-ghost w-full">Login dengan Google</button>; }
