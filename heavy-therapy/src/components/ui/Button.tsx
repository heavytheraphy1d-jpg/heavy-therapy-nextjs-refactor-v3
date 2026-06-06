import type React from 'react';
import Link from 'next/link';
type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: string; children: React.ReactNode; variant?: 'primary'|'ghost'; className?: string };
export function Button({ href, children, variant='primary', className='', type='button', ...buttonProps }: Props){
  const cls = `heavy-button ${variant==='primary'?'heavy-button-primary':'heavy-button-ghost'} ${className}`;
  if(href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type} className={cls} {...buttonProps}>{children}</button>;
}
