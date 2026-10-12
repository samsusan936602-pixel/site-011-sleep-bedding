"use client";

import Link from "next/link";
import { User, ShoppingBag, LogOut, Package } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth";
import { useCartStore } from "@/lib/store/cart";

export default function AccountPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const cartItems = useCartStore((s) => s.items);
  const cartCount = cartItems.reduce((n, i) => n + i.quantity, 0);
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  if (!user) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-6 px-4 py-24 text-center">
        <User size={56} className="text-[var(--text-muted)]" />
        <h1 className="font-[var(--font-display)] text-3xl font-semibold text-[var(--navy)]">Sign in to your account</h1>
        <p className="text-[var(--text-secondary)]">Access the profile saved in this browser.</p>
        <div className="flex gap-3">
          <Link href="/login" className="btn-primary rounded-full px-8 py-3.5 text-sm">Sign In</Link>
          <Link href="/register" className="btn-ghost rounded-full px-8 py-3.5 text-sm">Create Account</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-[var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[var(--navy)]">My Account</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">Welcome back, {user.name}.</p>
        </div>
        <button onClick={logout} className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--danger)] hover:text-[var(--danger)]">
          <LogOut size={16} /> Sign Out
        </button>
      </div>

      <p className="mt-4 text-sm text-[var(--text-secondary)]">Stored on this device only. No cloud sync or password recovery.</p>
      <button className="mt-3 text-sm underline" onClick={() => { if (window.confirm("Delete this local profile? This cannot be undone.")) useAuthStore.getState().deleteAccount(); }}>Delete local account</button>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-glow)]">
              <User size={20} className="text-[var(--accent)]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--navy)]">Profile</p>
              <p className="text-xs text-[var(--text-muted)]">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-glow)]">
              <ShoppingBag size={20} className="text-[var(--accent)]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[var(--navy)]">Cart ({cartCount} items)</p>
              <p className="text-xs text-[var(--text-muted)]">Subtotal: ${subtotal.toFixed(2)}</p>
            </div>
            <Link href="/cart" className="text-sm font-semibold text-[var(--accent)] hover:underline">View</Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-glow)]">
              <Package size={20} className="text-[var(--accent)]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--navy)]">Local Account</p>
              <p className="text-xs text-[var(--text-muted)]">This profile stays on this browser. Online payments and order tracking are not yet available.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}