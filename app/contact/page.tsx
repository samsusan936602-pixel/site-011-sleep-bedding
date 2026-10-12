"use client";

import { useState } from "react";
import { Mail, MapPin, Send, Check } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-[var(--font-display)] text-4xl font-semibold tracking-[-0.03em] text-[var(--navy)]">Contact Us</h1>
      <p className="mt-2 text-base text-[var(--text-secondary)]">Questions about a product or order? Reach out.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div>
          {sent ? (
            <div className="flex flex-col items-center gap-4 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--success)]/15">
                <Check size={28} className="text-[var(--success)]" />
              </div>
              <p className="text-lg font-semibold text-[var(--navy)]">Your email app is ready.</p>
              <p className="text-sm text-[var(--text-secondary)]">Please send your message from your email app. If it did not open, email support@janizorvex.com directly.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`; setSent(true); }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-[var(--navy)]">Name</label>
                  <input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-brand mt-1 w-full" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-[var(--navy)]">Email</label>
                  <input id="email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-brand mt-1 w-full" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="text-sm font-medium text-[var(--navy)]">Subject</label>
                <input id="subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-brand mt-1 w-full" />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium text-[var(--navy)]">Message</label>
                <textarea id="message" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-brand mt-1 w-full resize-none" />
              </div>
              <button type="submit" className="btn-primary rounded-full px-8 py-3 text-sm inline-flex items-center gap-2">
                <Send size={16} /> Open Email App
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">Contact</h3>
            <div className="mt-3 space-y-3 text-sm">
              <p className="flex items-center gap-2 text-[var(--text-secondary)]"><Mail size={16} className="text-[var(--accent)]" /> {siteConfig.email}</p>
              <p className="flex items-center gap-2 text-[var(--text-secondary)]"><MapPin size={16} className="text-[var(--accent)]" /> {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">Company</h3>
            <div className="mt-3 space-y-1 text-sm text-[var(--text-secondary)]">
              <p>{siteConfig.legal.companyName}</p>
              <p>Salt Lake County, Utah, United States</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}