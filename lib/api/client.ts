import { products } from "@/lib/data/products";

export function getProducts(opts?: { category?: string; sort?: string; limit?: number; id?: string }) {
  let result = [...products];
  if (opts?.id) return result.filter((p) => p.id === opts.id);
  if (opts?.category) result = result.filter((p) => p.categorySlug === opts.category);
  switch (opts?.sort) {
    case "price-low-high": result.sort((a, b) => a.price - b.price); break;
    case "price-high-low": result.sort((a, b) => b.price - a.price); break;
    case "top-rated": result.sort((a, b) => b.rating - a.rating); break;
  }
  if (opts?.limit) result = result.slice(0, opts.limit);
  return result;
}

export function getProductById(id: string) {
  return products.find((p) => p.id === id || p.slug === id);
}

export function getRelatedProducts(id: string, limit = 4) {
  const product = getProductById(id);
  if (!product) return [];
  return products.filter((p) => p.categorySlug === product.categorySlug && p.id !== id).slice(0, limit);
}

export function searchProducts(query: string) {
  const q = query.toLowerCase();
  return products.filter((p) =>
    p.title.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.categorySlug.toLowerCase().includes(q)
  );
}