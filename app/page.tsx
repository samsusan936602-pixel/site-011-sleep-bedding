"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Moon, Truck, RotateCcw, UserRound, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { ProductCard } from "@/components/product/ProductCard";
import { categories, siteConfig } from "@/config/site";
import { products } from "@/lib/data/products";

const homeImages = {
  hero: "/images/home/nocturne-moonlit-textiles.png",
  pillowLoft: "/images/home/guide-pillow-loft.png",
  weightedBlanket: "/images/home/guide-weighted-blanket.png",
  threadCount: "/images/home/guide-thread-count.png",
} as const;

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  if (subscribed) {
    return (
      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--success)]">
        <Check size={18} aria-hidden="true" />
        You are on the list. Check your inbox for 15% off.
      </div>
    );
  }
  return (
    <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (email) setSubscribed(true); }}>
      <label className="sr-only" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-white px-5 py-3 text-sm outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-glow)]" />
      <button type="submit" className="btn-primary whitespace-nowrap rounded-full px-6 py-3 text-sm">Join the list</button>
    </form>
  );
}

export default function Home() {
  const featuredProducts = useMemo(() => products.slice(0, 6), []);
  const heroProduct = useMemo(() => products.find((p) => p.images.length >= 1) ?? products[0], []);
  const galleryProducts = useMemo(() => products.filter((p) => p.images[0]).slice(10, 13), []);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tagCloudProducts = useMemo(() => {
    if (!activeTag) return products.slice(0, 8);
    return products.filter((p) => p.categorySlug === activeTag).slice(0, 8);
  }, [activeTag]);

  return (
    <>
      {/* Section 1: Text-Driven Hero */}
      <section className="relative isolate overflow-hidden bg-[var(--bg)]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-right bg-no-repeat opacity-80"
          style={{ backgroundImage: `url(${homeImages.hero})` }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#F5F0E8_0%,rgba(245,240,232,0.95)_48%,rgba(245,240,232,0.22)_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="py-20 sm:py-28 lg:py-32">
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }} className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
              Sleep &amp; Bedding Accessories
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08, ease: [0.32, 0.72, 0, 1] }} className="mt-6 max-w-4xl font-[var(--font-display)] text-5xl font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--navy)] sm:text-6xl xl:text-7xl">
              Better sleep starts with the right materials.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.16, ease: [0.32, 0.72, 0, 1] }} className="mt-8 max-w-xl text-base leading-7 text-[var(--text-secondary)]">
              Pillows, weighted blankets, sleep masks, and bedding — with fill weights, fabric specs, and certifications listed on every product page. No vague claims.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.24, ease: [0.32, 0.72, 0, 1] }} className="mt-10 flex flex-wrap gap-3">
              <MagneticButton>
                <Link href="/shop" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[var(--navy-light)]">
                  Shop all <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </MagneticButton>
              <Link href="/sleep-guide" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-7 py-3.5 text-sm font-semibold text-[var(--navy)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">
                Sleep guide
              </Link>
            </motion.div>
            <div className="mt-14 grid max-w-2xl grid-cols-3 border-t border-[var(--border)] pt-5 text-xs text-[var(--text-muted)] sm:text-sm">
              <div className="pr-4"><strong className="block text-[var(--navy)]">US only</strong>Ships within the United States</div>
              <div className="border-x border-[var(--border)] px-4"><strong className="block text-[var(--navy)]">{siteConfig.returnsWindowDays} days</strong>Returns window</div>
              <div className="pl-4"><strong className="block text-[var(--navy)]">Guest ready</strong>No account required</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <section className="border-b border-[var(--border)] bg-[var(--bg)] py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Truck, label: "Free US shipping", sub: `On orders over $${siteConfig.shipping.freeThreshold}` },
            { icon: RotateCcw, label: `${siteConfig.returnsWindowDays}-day returns`, sub: "Hassle-free return window" },
            { icon: Moon, label: "Sleep focused", sub: "Specs on every product page" },
            { icon: UserRound, label: "Guest checkout", sub: "No account required" },
          ].map((item, i) => (
            <RevealOnScroll key={i} delay={i * 0.06} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-glow)]">
                <item.icon size={18} className="text-[var(--accent)]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--navy)]">{item.label}</p>
                <p className="text-xs text-[var(--text-muted)]">{item.sub}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Section 3: Floating Tag Cloud Categories */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="border-b border-[var(--border)] pb-8">
              <h2 className="max-w-2xl font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">
                Browse by category.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7 text-[var(--text-secondary)]">
                Six categories covering everything from pillows to weighted blankets. Filter the list below.
              </p>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <div className="tag-cloud mt-8">
              <button onClick={() => setActiveTag(null)} className={`tag-cloud-item ${activeTag === null ? 'active' : ''}`}>All Products</button>
              {categories.map((cat) => (
                <button key={cat.id} onClick={() => setActiveTag(cat.slug)} className={`tag-cloud-item ${activeTag === cat.slug ? 'active' : ''}`}>
                  {cat.name}
                </button>
              ))}
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <div className="mt-10 divide-y divide-[var(--border)]">
              {tagCloudProducts.map((product, index) => (
                <Link key={product.id} href={`/product/${product.id}`} className="list-product group">
                  <div className="h-20 w-20 overflow-hidden rounded-lg bg-[var(--bg-secondary)] sm:h-24 sm:w-24">
                    <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-1.05" loading="lazy" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">{categories.find(c => c.slug === product.categorySlug)?.name || product.categorySlug}</p>
                    <h3 className="mt-1 line-clamp-1 font-[var(--font-display)] text-lg font-semibold text-[var(--navy)] transition-colors group-hover:text-[var(--accent)]">{product.title}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-[var(--text-secondary)]">{product.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-base font-bold text-[var(--navy)]">${product.price.toFixed(2)}</span>
                    <Plus className="text-[var(--accent)]" size={18} aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 4: Featured Products (List + Thumbnail) */}
      <section className="bg-[var(--bg-secondary)] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">A considered edit</p>
                <h2 className="mt-3 font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">Start with these.</h2>
              </div>
              <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] hover:text-[var(--accent)]">
                View all products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <div className="mt-12 divide-y divide-[var(--border)]">
              {featuredProducts.map((product, index) => (
                <Link key={product.id} href={`/product/${product.id}`} className="list-product group">
                  <div className="h-24 w-24 overflow-hidden rounded-lg bg-[var(--surface)] sm:h-28 sm:w-28">
                    <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-1.05" loading="lazy" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">{categories.find(c => c.slug === product.categorySlug)?.name}</p>
                    <h3 className="mt-1 line-clamp-1 font-[var(--font-display)] text-xl font-semibold text-[var(--navy)] transition-colors group-hover:text-[var(--accent)]">{product.title}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-[var(--text-secondary)]">{product.description}</p>
                    {product.materials && product.materials.length > 0 && (
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{product.materials.slice(0, 3).join(' / ')}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-[var(--navy)]">${product.price.toFixed(2)}</span>
                    <ArrowRight className="text-[var(--accent)]" size={18} aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 5: Sleep Guides */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="max-w-2xl font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">
              Sleep guides.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-[var(--text-secondary)]">
              Practical advice for better sleep — no fluff, just what works.
            </p>
          </RevealOnScroll>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { title: "Choosing the Right Pillow Loft", readTime: "5 min read", desc: "Side, back, or stomach sleeper? Match pillow height to your sleep position for proper spinal alignment.", img: homeImages.pillowLoft },
              { title: "Weighted Blanket Buying Guide", readTime: "7 min read", desc: "How to choose the right weight, size, and fill material. The 10% body weight rule explained.", img: homeImages.weightedBlanket },
              { title: "Thread Count Demystified", readTime: "6 min read", desc: "Why higher thread count doesn't always mean better sheets. Sateen vs percale, long-staple cotton explained.", img: homeImages.threadCount },
            ].map((item, i) => (
              <RevealOnScroll key={i} delay={i * 0.08}>
                <Link href="/sleep-guide" className="group block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all hover:shadow-lg">
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)]">
                    {item.img && <img src={item.img} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-1.05" loading="lazy" />}
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-[var(--text-muted)]">{item.readTime}</p>
                    <h3 className="mt-2 font-[var(--font-display)] text-xl font-semibold text-[var(--navy)]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{item.desc}</p>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Brand Story (Night Sky) */}
      <section className="night-section py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_.92fr] lg:items-center lg:px-8">
          <RevealOnScroll>
            <p className="text-sm font-semibold uppercase tracking-[0.13em] text-[var(--accent)]">Our approach</p>
            <h2 className="mt-4 max-w-xl font-[var(--font-display)] text-4xl font-semibold leading-[.98] tracking-[-0.03em] sm:text-5xl">
              Materials matter. Specs prove it.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/70">
              We list fill weights, fabric compositions, thread counts, and certifications on every product page. No vague claims about &quot;premium&quot; or &quot;luxury&quot; — the spec sheet tells the story.
            </p>
            <p className="mt-4 max-w-lg text-base leading-7 text-white/70">
              Products are sourced from established sleep brands and categorized by function. Pillows are pillows. Weighted blankets are weighted blankets. The materials list does the rest.
            </p>
            <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:text-white">
              About Nocturne <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <div className="border border-white/15 bg-white/[0.06] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/15 pb-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
                <span>Product detail</span><span>Open data</span>
              </div>
              <dl className="mt-2 divide-y divide-white/10">
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm"><dt className="text-white/55">SKU</dt><dd className="font-medium text-white">{heroProduct?.sku || "NCN-PIL-0001"}</dd></div>
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm"><dt className="text-white/55">Materials</dt><dd className="font-medium text-white">{heroProduct?.materials?.slice(0, 3).join(", ") || "Memory Foam, Cooling Gel, Cotton Cover"}</dd></div>
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-4 text-sm"><dt className="text-white/55">Returns</dt><dd className="font-medium text-white">{siteConfig.returnsWindowDays}-day window for eligible orders</dd></div>
              </dl>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Section 7: Product Gallery */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--border)] pb-8">
              <h2 className="max-w-lg font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">
                From the collection.
              </h2>
              <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] hover:text-[var(--accent)]">
                Browse all products <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </RevealOnScroll>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {galleryProducts.map((product, index) => (
              <RevealOnScroll key={product.id} delay={index * 0.08}>
                <Link href={`/product/${product.id}`} className="group block overflow-hidden rounded-2xl bg-[var(--bg-secondary)]">
                  <div className="aspect-[4/5] p-7">
                    <img src={product.images[0]} alt={product.title} className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.03]" loading="lazy" />
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border)] px-5 py-4">
                    <span className="line-clamp-1 text-sm font-semibold text-[var(--navy)]">{product.title}</span>
                    <Plus className="ml-3 shrink-0 text-[var(--accent)]" size={18} aria-hidden="true" />
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Newsletter */}
      <section className="bg-[var(--accent)] py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="font-[var(--font-display)] text-4xl font-semibold leading-none tracking-[-0.03em] text-[var(--navy)]">Sleep tips, now and then.</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[var(--navy)]/80">Product guides and new arrivals, sent with a first-order offer.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
