import { StaticImageData } from 'next/image';

type Product = {
  id: string;
  images: string[] | StaticImageData[];
  category: string;
  productName: string;
  price: number;
  description: string;
  stats?: object;
  affiliateLink?: string;
}

export type {
  Product
}
