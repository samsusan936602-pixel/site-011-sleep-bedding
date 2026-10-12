"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";

function ShopContent() {
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat") || "";
  const sort = searchParams.get("sort") || "featured";

  const filtered = useMemo(() => {
    let result = [...products];
    if (cat) result = result.filter((p) => p.categorySlug === cat);
    switch (sort) {
      case "price-low-high": result.sort((a, b) => a.price - b.price); break;
      case "price-high-low": result.sort((a, b) => b.price - a.price); break;
      case "top-rated": result.sort((a, b) => b.rating - a.rating); break;
    }
    return result;
  }, [cat, sort]);

  const activeCategory = categories.find((c) => c.slug === cat);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--navy)]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--navy)]">{activeCategory ? activeCategory.name : "Shop All"}</span>
      </nav>

      <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">
        {activeCategory ? activeCategory.name : "All Products"}
      </h1>
      <p className="mt-2 max-w-xl text-base text-[var(--text-secondary)]">
        {activeCategory ? activeCategory.description : "Pillows, weighted blankets, sleep masks, bedding sets, mattress toppers, and sleep accessories."}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <Link href="/shop" className={`tag-cloud-item ${!cat ? "active" : ""}`}>All</Link>
        {categories.map((c) => (
          <Link key={c.id} href={`/shop?cat=${c.slug}`} className={`tag-cloud-item ${cat === c.slug ? "active" : ""}`}>
            {c.name}
          </Link>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-[var(--text-muted)]">{filtered.length} {filtered.length === 1 ? "product" : "products"}</p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-[var(--text-muted)]">Sort:</label>
          <select id="sort" defaultValue={sort} className="input-brand text-sm" onChange={(e) => {
            const params = new URLSearchParams(searchParams.toString());
            if (e.target.value !== "featured") params.set("sort", e.target.value);
            else params.delete("sort");
            window.location.search = params.toString();
          }}>
            <option value="featured">Featured</option>
            <option value="price-low-high">Price: Low to High</option>
            <option value="price-high-low">Price: High to Low</option>
            <option value="top-rated">Top Rated</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center gap-4 py-20 text-center">
          <p className="text-lg font-semibold text-[var(--text-secondary)]">No products found</p>
          <Link href="/shop" className="btn-primary rounded-full px-6 py-3 text-sm">View All Products</Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}