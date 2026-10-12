"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Mail, Lock, User, Loader2 } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth";

export default function RegisterPage() {
  const router = useRouter();
  const register = useAuthStore((s) => s.register);
  const isLoading = useAuthStore((s) => s.isLoading);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 12) { setError("Password must be at least 12 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }
    const ok = await register(name, email, password);
    if (ok) router.push("/account");
    else setError(useAuthStore.getState().error);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-16 sm:px-6">
      <h1 className="font-[var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[var(--navy)]">Create Account</h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">Your account is saved only in this browser on this device.</p>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">No online account or email verification is created. Accounts do not sync across devices. Clearing browser data removes them; password recovery is unavailable. Use a unique password.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-[var(--navy)]">Full Name</label>
          <div className="relative mt-1">
            <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input id="name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" className="input-brand w-full pl-11" />
          </div>
        </div>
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
            <input id="password" autoComplete="new-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 12 characters" className="input-brand w-full pl-11" />
          </div>
        </div>
        <div>
          <label htmlFor="confirm" className="text-sm font-medium text-[var(--navy)]">Confirm Password</label>
          <div className="relative mt-1">
            <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input id="confirm" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter password" className="input-brand w-full pl-11" />
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-[var(--danger)]">{error}</p>}
        <button type="submit" disabled={isLoading} className="btn-primary w-full rounded-full py-3.5 text-sm disabled:opacity-50">
          {isLoading ? <Loader2 size={18} className="animate-spin mx-auto" /> : "Create Account"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-[var(--text-secondary)]">
        Already have an account? <Link href="/login" className="font-semibold text-[var(--accent)] hover:underline">Sign in</Link>
      </p>
    </div>
  );
}