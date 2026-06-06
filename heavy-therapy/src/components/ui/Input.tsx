import type React from 'react';
export function Input(props: React.InputHTMLAttributes<HTMLInputElement> & { label:string }){ return <label className="grid gap-2 text-sm text-zinc-300"><span>{props.label}</span><input {...props} className={`w-full ${props.className ?? ''}`} /></label>; }
