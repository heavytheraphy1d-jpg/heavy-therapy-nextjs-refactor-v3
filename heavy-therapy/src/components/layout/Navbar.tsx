import Image from 'next/image';
import Link from 'next/link';
export function Navbar(){
  return <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between bg-gradient-to-b from-black/70 to-transparent px-[5vw] py-5 backdrop-blur-md">
    <Link href="/" className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.32em]"><Image src="/assets/logo.webp" alt="Heavy Therapy" width={42} height={42} className="rounded-full" /><span className="hidden sm:inline">Heavy Therapy</span></Link>
    <nav className="hidden items-center gap-8 text-xs uppercase tracking-[.18em] text-zinc-200 md:flex"><Link href="/shop">Shop</Link><Link href="/tracking">Tracking</Link><Link href="/orders">Orders</Link><Link href="/cart">Cart</Link></nav>
    <Link href="/auth/login" className="heavy-button heavy-button-ghost px-4 py-3">Login</Link>
  </header>
}
