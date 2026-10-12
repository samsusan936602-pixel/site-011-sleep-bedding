"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  const cat = searchParams.get("cat") || "";
  const [query, setQuery] = useState(q);

  const results = useMemo(() => {
    let r = [...products];
    if (q) {
      const query = q.toLowerCase();
      r = r.filter((p) => p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.categorySlug.toLowerCase().includes(query));
    }
    if (cat) r = r.filter((p) => p.categorySlug === cat);
    return r;
  }, [q, cat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Search</h1>
      <form className="mt-6 flex gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input type="search" placeholder="Search products..." defaultValue={q} onChange={(e) => setQuery(e.target.value)} className="input-brand w-full pl-12" />
        </div>
        <button type="submit" className="btn-primary rounded-lg px-6 py-2.5 text-sm">Search</button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link href="/search" className={`tag-cloud-item ${!cat ? "active" : ""}`}>All</Link>
        {categories.map((c) => (
          <Link key={c.id} href={`/search?cat=${c.slug}${q ? `&q=${q}` : ""}`} className={`tag-cloud-item ${cat === c.slug ? "active" : ""}`}>{c.name}</Link>
        ))}
      </div>
      <p className="mt-6 text-sm text-[var(--text-muted)]">{results.length} {results.length === 1 ? "result" : "results"}{q && ` for "${q}"`}</p>
      {results.length === 0 ? (
        <div className="mt-8 py-20 text-center">
          <p className="text-lg font-semibold text-[var(--text-secondary)]">No products found</p>
          <Link href="/shop" className="mt-4 inline-block btn-primary rounded-full px-6 py-3 text-sm">View All Products</Link>
        </div>
      ) : (
        <div className="mt-6 divide-y divide-[var(--border)]">
          {results.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="list-product group">
              <div className="h-20 w-20 overflow-hidden rounded-lg bg-[var(--bg-secondary)] sm:h-24 sm:w-24">
                <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain p-2" loading="lazy" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">{categories.find(c => c.slug === product.categorySlug)?.name}</p>
                <h3 className="mt-1 line-clamp-1 font-[var(--font-display)] text-lg font-semibold text-[var(--navy)] group-hover:text-[var(--accent)]">{product.title}</h3>
                <p className="mt-1 line-clamp-1 text-sm text-[var(--text-secondary)]">{product.description}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-base font-bold text-[var(--navy)]">${product.price.toFixed(2)}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}