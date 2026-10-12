"use client";

import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/lib/store/cart";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center">
        <ShoppingBag size={56} className="text-[var(--text-muted)]" />
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--navy)]">Your cart is empty</h1>
        <p className="text-[var(--text-secondary)]">Browse our collection of sleep and bedding accessories.</p>
        <Link href="/shop" className="btn-primary rounded-full px-8 py-3.5 text-sm">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Your Cart</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="divide-y divide-[var(--border)]">
          {items.map((item) => (
            <div key={`${item.productId}-${item.variantTitle}`} className="flex gap-4 py-6">
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-secondary)] p-3">
                <img src={item.image} alt={item.title} className="h-full w-full object-contain" />
              </div>
              <div className="flex-1">
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--navy)]">{item.title}</h3>
                {item.variantTitle && item.variantTitle !== "One Size" && (
                  <p className="text-sm text-[var(--text-muted)]">{item.variantTitle}</p>
                )}
                {item.variantMaterial && item.variantMaterial !== "Standard" && (
                  <p className="text-xs text-[var(--text-muted)]">{item.variantMaterial}</p>
                )}
                <p className="mt-1 text-lg font-bold text-[var(--navy)]">${item.price.toFixed(2)}</p>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-1.5">
                    <button onClick={() => updateQuantity(item.productId, item.variantTitle, item.quantity - 1)} aria-label="Decrease"><Minus size={14} /></button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.variantTitle, item.quantity + 1)} aria-label="Increase"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeItem(item.productId, item.variantTitle)} className="flex items-center gap-1 text-sm text-[var(--text-muted)] hover:text-[var(--danger)]">
                    <Trash2 size={16} /> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="font-[var(--font-display)] text-xl font-semibold text-[var(--navy)]">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Subtotal</span><span className="font-semibold text-[var(--navy)]">${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--text-secondary)]">Shipping</span><span className="text-[var(--text-muted)]">Calculated at checkout</span></div>
          </div>
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <div className="flex justify-between"><span className="font-semibold text-[var(--navy)]">Total</span><span className="text-xl font-bold text-[var(--navy)]">${subtotal.toFixed(2)}</span></div>
          </div>
          <Link href="/checkout" className="mt-6 block btn-primary rounded-full py-3.5 text-center text-sm">Proceed to Checkout</Link>
          <Link href="/shop" className="mt-3 block text-center text-sm text-[var(--text-secondary)] hover:text-[var(--navy)]">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}