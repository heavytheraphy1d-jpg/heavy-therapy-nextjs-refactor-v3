import Image from 'next/image';
import Link from 'next/link';
export function Footer(){
  return <footer className="border-t border-white/15 px-[6vw] py-16 text-center text-zinc-400"><Image src="/assets/logo.webp" alt="Heavy Therapy logo" width={88} height={88} className="mx-auto mb-5 rounded-full" /><p>© 2026 Heavy Therapy. Premium streetwear e-commerce experience.</p><div className="mt-5 flex justify-center gap-5 text-white"><Link href="/shop">Shop</Link><Link href="/tracking">Tracking</Link><Link href="/admin/login">Admin</Link></div></footer>
}
