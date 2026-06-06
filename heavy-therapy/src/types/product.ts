export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  color?: string;
  category: string;
  description: string;
  images: string[];
  sizes: { id?: string; size: 'S' | 'M' | 'L' | 'XL' | string; stock: number; sku?: string | null }[];
  active: boolean;
};
