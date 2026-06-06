import { Button } from '@/components/ui/Button';
export function Hero(){
  return <section className="relative flex min-h-screen items-center overflow-hidden px-[7vw] pt-24">
    <video className="absolute inset-0 -z-20 h-full w-full object-cover saturate-75" autoPlay muted loop playsInline poster="/assets/products/black-tee.png"><source src="/assets/hero-video.mp4" type="video/mp4" /></video>
    <div className="editorial-gradient absolute inset-0 -z-10" />
    <div className="max-w-5xl"><p className="heavy-eyebrow mb-5">New Collection / Spring Summer</p><h1 className="heavy-title text-[18vw] md:text-[12vw]">HEAVY<br/>THERAPY</h1><p className="my-8 text-2xl text-zinc-100 md:text-4xl">Wear the Therapy. Feel the Heavy.</p><div className="flex flex-wrap gap-3"><Button href="/shop">Shop Now</Button><Button href="#story" variant="ghost">Discover</Button></div></div>
  </section>
}
