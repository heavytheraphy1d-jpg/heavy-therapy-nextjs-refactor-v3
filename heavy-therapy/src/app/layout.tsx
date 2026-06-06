import type React from 'react';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import '@/styles/globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Loader } from '@/components/ui/Loader';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Heavy Therapy - Premium Streetwear Store', template: '%s | Heavy Therapy' },
  description: 'Heavy Therapy adalah e-commerce premium streetwear. Wear the Therapy. Feel the Heavy.',
  openGraph: { title: 'Heavy Therapy', description: 'Premium streetwear e-commerce.', url: '/', siteName: 'Heavy Therapy', images: ['/assets/logo.webp'], type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Heavy Therapy', description: 'Premium streetwear e-commerce.', images: ['/assets/logo.webp'] },
  icons: { icon: '/assets/favicon.png', apple: '/assets/favicon.png' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <Loader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
