"use client";

import Link from "next/link";
import { ArrowRight, Moon } from "lucide-react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { products } from "@/lib/data/products";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  const storyImage = products.find((p) => p.images.length >= 1)?.images[0];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <RevealOnScroll>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">About JANI ZORVEX</p>
        <h1 className="mt-4 font-[var(--font-display)] text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-[var(--navy)] sm:text-5xl">
          Materials matter. Specs prove it.
        </h1>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)]">
          <div className="aspect-[16/8] p-8">
            {storyImage && <img src={storyImage} alt="JANI ZORVEX product" className="h-full w-full object-contain" />}
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.15}>
        <div className="mt-8 space-y-4 text-base leading-7 text-[var(--text-secondary)]">
          <p>
            JANI ZORVEX is operated by JANI ZORVEX INC in Salt Lake City, Utah. It is a sleep and bedding accessories store built on a simple principle: list the materials, fill weights, fabric compositions, and certifications on every product page. No vague claims about &quot;premium&quot; or &quot;luxury.&quot;
          </p>
          <p>
            Products are sourced from established sleep brands and categorized by function. Pillows go in pillows. Weighted blankets go in weighted blankets. The spec sheet tells the rest.
          </p>
          <p>
            We ship within the United States only. Returns are accepted within {siteConfig.returnsWindowDays} days. Guest checkout is available — no account required.
          </p>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.2}>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <Moon size={24} className="text-[var(--accent)]" />
            <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[var(--navy)]">Spec-first</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Fill weights, thread counts, and certifications on every page.</p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <Moon size={24} className="text-[var(--accent)]" />
            <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[var(--navy)]">Categorized</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Four categories, each serving a specific sleep need.</p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <Moon size={24} className="text-[var(--accent)]" />
            <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[var(--navy)]">US only</h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Ships within the United States. {siteConfig.returnsWindowDays}-day returns.</p>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll delay={0.25}>
        <div className="mt-10">
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--navy)] hover:text-[var(--accent)]">
            Browse products <ArrowRight size={16} />
          </Link>
        </div>
      </RevealOnScroll>
    </div>
  );
}
