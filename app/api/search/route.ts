import { products } from "@/lib/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").toLowerCase();
  const cat = searchParams.get("cat");

  let result = [...products];
  if (q) {
    result = result.filter((p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categorySlug.toLowerCase().includes(q)
    );
  }
  if (cat) result = result.filter((p) => p.categorySlug === cat);

  return Response.json({ results: result, total: result.length, query: q });
}