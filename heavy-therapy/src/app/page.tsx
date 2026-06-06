import { Hero } from '@/components/home/Hero';
import { BrandStory } from '@/components/home/BrandStory';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import Image from 'next/image';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedProducts />
      <section className="grid gap-10 px-[6vw] py-24 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div>
          <p className="heavy-eyebrow mb-5">Craft / Fabric / Print</p>
          <h2 className="heavy-title mb-6 text-5xl md:text-7xl">Built for culture. Designed for elevation.</h2>
          <p className="max-w-xl text-lg leading-8 text-zinc-300">Heavy Therapy mempertahankan karakter premium streetwear lama, tetapi sekarang siap menjadi store lengkap dengan cart, checkout, order tracking, dan dashboard admin.</p>
        </div>
        <div className="heavy-card overflow-hidden rounded-[42px]">
          <Image src="/assets/lookbook/black-worn-2.png" alt="Heavy Therapy editorial lookbook" width={1122} height={1402} className="h-[680px] w-full object-cover" priority />
        </div>
      </section>
      <BrandStory />
    </main>
  );
}
