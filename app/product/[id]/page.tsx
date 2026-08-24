import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import { ProductDetailClient } from "./ProductDetailClient";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => {
    const product = products.find((p) => p.id === id || p.slug === id);
    if (!product) return { title: "Product Not Found" };
    return {
      title: `${product.title} — Nocturne`,
      description: product.description.slice(0, 160),
      openGraph: { title: product.title, description: product.description.slice(0, 160), images: product.images.slice(0, 1) },
    };
  });
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return params.then(({ id }) => {
    const product = products.find((p) => p.id === id || p.slug === id);
    if (!product) notFound();
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.description,
      sku: product.sku,
      brand: { "@type": "Brand", name: "Nocturne" },
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "USD",
        availability: product.variants.some((v) => v.available) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      },
    };
    return (
      <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ProductDetailClient product={product} />
      </>
    );
  });
}