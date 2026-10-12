"use client";

import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { products } from "@/lib/data/products";

const guides = [
  { title: "Choosing the Right Pillow Loft", desc: "Side sleepers need higher loft (4-6 inches) to fill the gap between shoulder and head. Back sleepers need medium loft (3-5 inches). Stomach sleepers need low loft (2-3 inches) to prevent neck strain. Memory foam contours to your head shape, while down alternative provides a softer, more moldable surface.", img: products.find(p => p.categorySlug === "pillows")?.images[0] },
  { title: "Weighted Blanket Buying Guide", desc: "The general rule: choose a blanket that is approximately 10% of your body weight. A 150 lb person should use a 15 lb blanket. A 200 lb person should use a 20 lb blanket. Glass bead fill distributes weight more evenly than plastic pellets. Look for 7-layer construction with quilted pockets to prevent shifting.", img: products.find(p => p.categorySlug === "weighted-blankets")?.images[0] },
  { title: "Thread Count Demystified", desc: "Higher thread count does not always mean better quality. A 300-thread-count sheet made from long-staple cotton will outlast a 600-thread-count sheet made from short-staple cotton. Sateen weave feels smoother and has a slight sheen. Percale weave feels crisper and is more breathable. Look for 100% long-staple or extra-long-staple cotton.", img: products.find(p => p.categorySlug === "bedding-sets")?.images[0] },
  { title: "Mattress Topper Thickness Guide", desc: "2-inch toppers add subtle cushioning for mattresses that are slightly too firm. 3-inch toppers provide more significant comfort changes. 4-inch toppers are for mattresses that are significantly too firm or have visible sagging. Memory foam toppers relieve pressure points. Latex toppers provide bounce and cooling.", img: products.find(p => p.categorySlug === "mattress-toppers")?.images[0] },
  { title: "Sleep Mask Materials Compared", desc: "Silk masks are gentle on skin and hair, with natural temperature regulation. Contoured foam masks create a cavity around the eyes, allowing you to blink freely. Look for adjustable straps that do not pull hair. Full coverage masks block 100% of light when properly fitted to the nose bridge.", img: products.find(p => p.categorySlug === "sleep-masks")?.images[0] },
  { title: "Creating a Sleep Environment", desc: "Keep bedroom temperature between 60-67F (15-19C). Use blackout curtains or a sleep mask to eliminate light. White noise machines mask disruptive sounds. Aromatherapy diffusers with lavender have been shown to improve sleep quality in some studies. Remove electronic devices or use blue light filters 1 hour before bed.", img: products.find(p => p.categorySlug === "sleep-accessories")?.images[0] },
];

export default function SleepGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">Sleep Guide</p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">Practical sleep advice.</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-[var(--text-secondary)]">No fluff. Just specific, actionable advice for choosing sleep products and improving sleep quality.</p>
      </RevealOnScroll>

      <div className="mt-12 space-y-12">
        {guides.map((guide, i) => (
          <RevealOnScroll key={i} delay={i * 0.05}>
            <article className="grid gap-6 border-b border-[var(--border)] pb-12 sm:grid-cols-[1fr_2fr]">
              {guide.img && (
                <div className="aspect-square overflow-hidden rounded-2xl bg-[var(--bg-secondary)] p-6">
                  <img src={guide.img} alt={guide.title} className="h-full w-full object-contain" loading="lazy" />
                </div>
              )}
              <div>
                <h2 className="font-[var(--font-display)] text-2xl font-semibold text-[var(--navy)]">{guide.title}</h2>
                <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">{guide.desc}</p>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}