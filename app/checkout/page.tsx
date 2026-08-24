"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";
import { siteConfig } from "@/config/site";

export default function CheckoutPage() {
  const { items, clear } = useCartStore();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "", firstName: "", lastName: "", address: "", city: "", state: "", zip: "", phone: "",
    shippingMethod: "standard",
  });
  const [submitted, setSubmitted] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = form.shippingMethod === "overnight" ? siteConfig.shipping.overnightRate : form.shippingMethod === "expedited" ? siteConfig.shipping.expeditedRate : subtotal >= siteConfig.shipping.freeThreshold ? 0 : siteConfig.shipping.standardRate;
  const total = subtotal + shipping;

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--success)]/15">
          <Check size={32} className="text-[var(--success)]" />
        </div>
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--navy)]">Order Placed</h1>
        <p className="text-[var(--text-secondary)]">A confirmation email will be sent to {form.email || "your email address"}.</p>
        <Link href="/shop" className="btn-primary rounded-full px-8 py-3.5 text-sm">Continue Shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center">
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--navy)]">Your cart is empty</h1>
        <Link href="/shop" className="btn-primary rounded-full px-8 py-3.5 text-sm">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Checkout</h1>

      <div className="mt-8 flex items-center gap-2 text-sm">
        <span className={`flex h-7 w-7 items-center justify-center rounded-full ${step >= 1 ? "bg-[var(--navy)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"}`}>1</span>
        <span className={step >= 1 ? "font-medium text-[var(--navy)]" : "text-[var(--text-muted)]"}>Contact</span>
        <ChevronRight size={16} className="text-[var(--text-muted)]" />
        <span className={`flex h-7 w-7 items-center justify-center rounded-full ${step >= 2 ? "bg-[var(--navy)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"}`}>2</span>
        <span className={step >= 2 ? "font-medium text-[var(--navy)]" : "text-[var(--text-muted)]"}>Shipping</span>
        <ChevronRight size={16} className="text-[var(--text-muted)]" />
        <span className={`flex h-7 w-7 items-center justify-center rounded-full ${step >= 3 ? "bg-[var(--navy)] text-white" : "bg-[var(--bg-secondary)] text-[var(--text-muted)]"}`}>3</span>
        <span className={step >= 3 ? "font-medium text-[var(--navy)]" : "text-[var(--text-muted)]"}>Review</span>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--navy)]">Contact Information</h2>
              <input type="email" placeholder="Email address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-brand w-full" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="First name" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input-brand w-full" />
                <input placeholder="Last name" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input-brand w-full" />
              </div>
              <input placeholder="Phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-brand w-full" />
              <button onClick={() => setStep(2)} disabled={!form.email || !form.firstName || !form.lastName} className="btn-primary rounded-full px-8 py-3 text-sm disabled:opacity-50">Continue to Shipping</button>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--navy)]">Shipping Address</h2>
              <input placeholder="Street address" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="input-brand w-full" />
              <div className="grid grid-cols-2 gap-4">
                <input placeholder="City" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input-brand w-full" />
                <input placeholder="State" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="input-brand w-full" />
              </div>
              <input placeholder="ZIP code" required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="input-brand w-full" />
              <div className="space-y-2">
                <label className="flex items-center gap-3 rounded-lg border border-[var(--border)] p-3 cursor-pointer hover:border-[var(--accent)]">
                  <input type="radio" name="shipping" value="standard" checked={form.shippingMethod === "standard"} onChange={(e) => setForm({ ...form, shippingMethod: e.target.value })} />
                  <div className="flex-1"><p className="text-sm font-medium text-[var(--navy)]">Standard (3-5 business days)</p><p className="text-xs text-[var(--text-muted)]">{subtotal >= siteConfig.shipping.freeThreshold ? "Free" : `$${siteConfig.shipping.standardRate.toFixed(2)}`}</p></div>
                </label>
                <label className="flex items-center gap-3 rounded-lg border border-[var(--border)] p-3 cursor-pointer hover:border-[var(--accent)]">
                  <input type="radio" name="shipping" value="expedited" checked={form.shippingMethod === "expedited"} onChange={(e) => setForm({ ...form, shippingMethod: e.target.value })} />
                  <div className="flex-1"><p className="text-sm font-medium text-[var(--navy)]">Expedited (2-3 business days)</p><p className="text-xs text-[var(--text-muted)]">${siteConfig.shipping.expeditedRate.toFixed(2)}</p></div>
                </label>
                <label className="flex items-center gap-3 rounded-lg border border-[var(--border)] p-3 cursor-pointer hover:border-[var(--accent)]">
                  <input type="radio" name="shipping" value="overnight" checked={form.shippingMethod === "overnight"} onChange={(e) => setForm({ ...form, shippingMethod: e.target.value })} />
                  <div className="flex-1"><p className="text-sm font-medium text-[var(--navy)]">Overnight (1 business day)</p><p className="text-xs text-[var(--text-muted)]">${siteConfig.shipping.overnightRate.toFixed(2)}</p></div>
                </label>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="btn-ghost rounded-full px-6 py-3 text-sm">Back</button>
                <button onClick={() => setStep(3)} disabled={!form.address || !form.city || !form.state || !form.zip} className="btn-primary rounded-full px-8 py-3 text-sm disabled:opacity-50">Continue to Review</button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--navy)]">Review Your Order</h2>
              <div className="rounded-xl border border-[var(--border)] p-4 text-sm">
                <p className="font-semibold text-[var(--navy)]">Contact</p>
                <p className="text-[var(--text-secondary)]">{form.firstName} {form.lastName}</p>
                <p className="text-[var(--text-secondary)]">{form.email} / {form.phone}</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] p-4 text-sm">
                <p className="font-semibold text-[var(--navy)]">Shipping Address</p>
                <p className="text-[var(--text-secondary)]">{form.address}, {form.city}, {form.state} {form.zip}</p>
                <p className="text-[var(--text-muted)] mt-1">Method: {form.shippingMethod === "overnight" ? "Overnight" : form.shippingMethod === "expedited" ? "Expedited" : "Standard"}</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-semibold text-[var(--navy)]">Items ({items.length})</p>
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantTitle}`} className="mt-2 flex items-center gap-3 text-sm">
                    <img src={item.image} alt={item.title} className="h-12 w-12 rounded bg-[var(--bg-secondary)] object-contain p-1" />
                    <div className="flex-1"><p className="text-[var(--navy)]">{item.title}</p><p className="text-[var(--text-muted)]">Qty: {item.quantity}</p></div>
                    <p className="font-medium text-[var(--navy)]">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="btn-ghost rounded-full px-6 py-3 text-sm">Back</button>
                <button onClick={() => { clear(); setSubmitted(true); }} className="flex-1 btn-primary rounded-full py-3 text-sm">Place Order</button>
              </div>
            </div>
          )}
        </div>

        <div className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-[var(--font-display)] text-lg font-semibold text-[var(--navy)]">Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Subtotal ({items.length} items)</span><span className="font-medium text-[var(--navy)]">${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Shipping</span><span className="font-medium text-[var(--navy)]">${shipping.toFixed(2)}</span></div>
          </div>
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <div className="flex justify-between"><span className="font-semibold text-[var(--navy)]">Total</span><span className="text-xl font-bold text-[var(--navy)]">${total.toFixed(2)}</span></div>
          </div>
          <p className="mt-4 text-xs text-[var(--text-muted)]">Ships within the United States only. {siteConfig.returnsWindowDays}-day return window.</p>
        </div>
      </div>
    </div>
  );
}