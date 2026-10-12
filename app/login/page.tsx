"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = await login(email, password);
    if (ok) router.push("/account");
    else setError(useAuthStore.getState().error);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="font-[var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[var(--navy)]">Sign In</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Sign in to the account saved on this browser.</p>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">No online account or email verification is created. Accounts do not sync across devices. Clearing browser data removes them; password recovery is unavailable. Use a unique password.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="text-sm font-medium text-[var(--navy)]">Email</label>
          <div className="relative mt-1">
            <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input id="email" autoComplete="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-brand w-full pl-11" />
          </div>
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium text-[var(--navy)]">Password</label>
          <div className="relative mt-1">
            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input id="password" autoComplete="current-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-brand w-full pl-11" />
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-[var(--danger)]">{error}</p>}
        <button type="submit" disabled={isLoading} className="btn-primary w-full rounded-full py-3.5 text-sm disabled:opacity-50">
          {isLoading ? <Loader2 size={18} className="animate-spin mx-auto" /> : "Sign In"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
        Don&apos;t have an account? <Link href="/register" className="font-semibold text-[var(--accent)] hover:underline">Create one</Link>
      </p>
      <p className="mt-4 text-center text-xs text-[var(--text-muted)]">
        Guest checkout is available — no account required to purchase.
      </p>
    </div>
  );
}