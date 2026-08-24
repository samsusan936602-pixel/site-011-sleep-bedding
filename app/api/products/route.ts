import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const cat = searchParams.get("category");
  const sort = searchParams.get("sort");
  const limit = searchParams.get("limit");

  let result = [...products];
  if (id) result = result.filter((p) => p.id === id || p.slug === id);
  if (cat) result = result.filter((p) => p.categorySlug === cat);
  switch (sort) {
    case "price-low-high": result.sort((a, b) => a.price - b.price); break;
    case "price-high-low": result.sort((a, b) => b.price - a.price); break;
    case "top-rated": result.sort((a, b) => b.rating - a.rating); break;
  }
  if (limit) result = result.slice(0, parseInt(limit));

  return Response.json({ products: result, total: result.length });
}