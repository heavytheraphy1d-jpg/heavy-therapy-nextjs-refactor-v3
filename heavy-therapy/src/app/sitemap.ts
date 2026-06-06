import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return ['', '/shop', '/cart', '/checkout', '/tracking'].map((path) => ({ url: `${site}${path}`, lastModified: new Date(), changeFrequency: 'weekly', priority: path === '' ? 1 : .8 }));
}
