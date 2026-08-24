export interface Product {
  id: string;
  title: string;
  slug: string;
  price: number;
  compareAtPrice: number;
  images: string[];
  categorySlug: string;
  rating: number;
  reviewCount: number;
  reviews: never[];
  description: string;
  variants: {
    title: string;
    material: string;
    size: string;
    available: boolean;
    price: number;
    compareAtPrice: number;
    sku: string;
  }[];
  sku: string;
  materials: string[];
  specs: { label: string; value: string }[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
}