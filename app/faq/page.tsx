"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";

const faqs = [
  { category: "Orders", q: "Do I need an account to place an order?", a: "No account is needed to browse, build your cart, or review checkout. Online payment is not yet available." },
  { category: "Orders", q: "How long is the return window?", a: `Returns are accepted within ${siteConfig.returnsWindowDays} days of delivery. Items must be unused and in original packaging.` },
  { category: "Shipping", q: "Do you ship outside the United States?", a: "No. We currently ship only within the United States, including APO/FPO addresses." },
  { category: "Shipping", q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Expedited (2-3 days) and overnight options are available at checkout." },
  { category: "Shipping", q: "Is free shipping available?", a: `Yes. Orders over $${siteConfig.shipping.freeThreshold} qualify for free standard shipping.` },
  { category: "Products", q: "Are product specs listed on each page?", a: "Yes. Fill weights, fabric compositions, thread counts, and certifications are listed on every product page." },
  { category: "Products", q: "Where do your products come from?", a: "Products are sourced from established sleep brands. The source store is listed in the product data." },
  { category: "Products", q: "Do you sell mattresses?", a: "We carry mattress toppers and pads, plus a selection of sleep accessories including bed frames and foundations." },
  { category: "Returns", q: "How do I start a return?", a: "Contact support within the return window. Include your order number and reason for return." },
  { category: "Returns", q: "What items are non-returnable?", a: "Opened pillows, used mattress toppers, and items marked final sale are non-returnable for hygiene reasons." },
  { category: "Returns", q: "Who pays for return shipping?", a: "Customers are responsible for return shipping costs unless the item arrived damaged or defective." },
  { category: "Returns", q: "What if my item arrived damaged?", a: "Contact support within 48 hours of delivery with photos. We will arrange a replacement or refund." },
  { category: "Payment", q: "What payment methods do you accept?", a: "Payment logos are displayed for reference. Online payments are not yet enabled; no cards are collected or charged." },
  { category: "Payment", q: "Is checkout secure?", a: "Yes. Checkout uses SSL encryption. We do not store credit card information." },
  { category: "Account", q: "What are the benefits of creating an account?", a: "A local profile is saved in this browser only. It does not sync to other devices and does not provide online order tracking." },
  { category: "Account", q: "How do I reset my password?", a: 'Local passwords cannot be recovered by support. Clear this site’s browser data to remove local accounts, then register again. This also removes your saved cart.' },
  { category: "Policies", q: "Do you have a warranty?", a: "Yes. Warranty terms vary by product category. See our Warranty page for details." },
  { category: "Policies", q: "What is Prop 65?", a: "California Proposition 65 requires warnings for products containing certain chemicals. See our Prop 65 page for more information." },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(faqs.map((f) => f.category)))];
  const filtered = activeCategory === "All" ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Frequently Asked Questions</h1>
      <p className="mt-2 text-base text-[var(--text-secondary)]">Quick answers to common questions.</p>

      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button key={cat} onClick={() => setActiveCategory(cat)} className={`tag-cloud-item ${activeCategory === cat ? "active" : ""}`}>{cat}</button>
        ))}
      </div>

      <div className="mt-8 divide-y divide-[var(--border)]">
        {filtered.map((faq, i) => {
          const idx = faqs.indexOf(faq);
          const isOpen = openIndex === idx;
          return (
            <div key={i} className="py-4">
              <button onClick={() => setOpenIndex(isOpen ? null : idx)} className="flex w-full items-center justify-between gap-4 text-left">
                <span className="text-sm font-semibold text-[var(--navy)]">{faq.q}</span>
                <ChevronDown size={18} className={`shrink-0 text-[var(--accent)] transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }} className="overflow-hidden">
                    <p className="pt-3 text-sm leading-6 text-[var(--text-secondary)]">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}