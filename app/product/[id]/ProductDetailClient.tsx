"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus, Plus, Star, Truck, RotateCcw, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { useCartStore } from "@/lib/store/cart";
import { useToast } from "@/components/ui/Toast";
import { categories, siteConfig } from "@/config/site";
import { products } from "@/lib/data/products";
import type { Product } from "@/lib/api/types";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { addToast } = useToast();

  const availableVariantIndex = useMemo(() => {
    const idx = product.variants.findIndex((v) => v.available);
    return idx >= 0 ? idx : 0;
  }, [product]);

  const [selectedVariant, setSelectedVariant] = useState(availableVariantIndex);
  const variant = product.variants[selectedVariant];
  const isAvailable = variant?.available !== false;

  const relatedProducts = useMemo(() => {
    return products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);
  }, [product]);

  const handleAddToCart = () => {
    if (!isAvailable || !variant) return;
    for (let i = 0; i < quantity; i++) addItem({
      productId: product.id,
      title: product.title,
      price: variant.price,
      image: product.images[0],
      variantTitle: variant.title,
      variantMaterial: variant.material,
      variantSize: variant.size,
    });
    addToast(`${product.title} added to cart`);
    openCart();
  };

  const category = categories.find((c) => c.slug === product.categorySlug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <nav className="text-sm text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[var(--navy)]">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?cat=${product.categorySlug}`} className="hover:text-[var(--navy)]">{category?.name || "Shop"}</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--navy)]">{product.title}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]">
            <div className="aspect-square p-8">
              <img src={product.images[selectedImage]} alt={product.title} className="h-full w-full object-contain" />
            </div>
          </div>
          {product.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {product.images.map((img: string, i: number) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={`h-20 w-20 overflow-hidden rounded-lg border-2 bg-[var(--bg-secondary)] p-2 transition ${selectedImage === i ? "border-[var(--accent)]" : "border-[var(--border)]"}`}>
                  <img src={img} alt={`${product.title} ${i + 1}`} className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">{category?.name}</p>
          <h1 className="mt-2 font-[var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[var(--navy)] sm:text-4xl">{product.title}</h1>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold text-[var(--navy)]">${variant?.price?.toFixed(2) || product.price.toFixed(2)}</span>
            {variant?.compareAtPrice && variant.compareAtPrice > variant.price && (
              <span className="text-lg text-[var(--text-muted)] line-through">${variant.compareAtPrice.toFixed(2)}</span>
            )}
          </div>
          <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">{product.description}</p>

          {product.specs && product.specs.length > 0 && (
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--navy)]">Specifications</h3>
              <dl className="mt-3 divide-y divide-[var(--border)]">
                {product.specs.map((spec, i) => (
                  <div key={i} className="grid grid-cols-[10rem_1fr] gap-4 py-2.5 text-sm">
                    <dt className="text-[var(--text-muted)]">{spec.label}</dt>
                    <dd className="font-medium text-[var(--navy)]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {product.variants.length > 1 && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-[var(--navy)]">Select Option</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedVariant(i)}
                    disabled={!v.available}
                    className={`rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                      selectedVariant === i
                        ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                        : v.available
                        ? "border-[var(--border)] text-[var(--navy)] hover:border-[var(--accent)]"
                        : "border-[var(--border)] text-[var(--text-muted)] opacity-50 cursor-not-allowed"
                    }`}
                  >
                    {v.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2.5">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={16} /></button>
              <span className="w-8 text-center text-sm font-medium">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(99, quantity + 1))} aria-label="Increase quantity"><Plus size={16} /></button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!isAvailable}
              className="flex-1 btn-primary rounded-full py-3.5 text-sm disabled:opacity-50"
            >
              {isAvailable ? "Add to Cart" : "Sold Out"}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[var(--border)] pt-6">
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Truck size={16} className="text-[var(--accent)]" />
              <span>Free shipping over ${siteConfig.shipping.freeThreshold}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <RotateCcw size={16} className="text-[var(--accent)]" />
              <span>{siteConfig.returnsWindowDays}-day returns</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Shield size={16} className="text-[var(--accent)]" />
              <span>Guest checkout</span>
            </div>
          </div>

          {product.sku && (
            <p className="mt-4 text-xs text-[var(--text-muted)]">SKU: {product.sku}</p>
          )}
          {product.materials && product.materials.length > 0 && (
            <p className="mt-1 text-xs text-[var(--text-muted)]">Materials: {product.materials.join(", ")}</p>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--navy)]">You might also like</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rp) => (
              <ProductCardMini key={rp.id} product={rp} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function ProductCardMini({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:border-[var(--accent-soft)] hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-[var(--bg-secondary)] p-4">
        <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-1.05" loading="lazy" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-[var(--navy)]">{product.title}</h3>
        <div className="mt-auto pt-3">
          <span className="text-base font-bold text-[var(--navy)]">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </Link>
  );
}
