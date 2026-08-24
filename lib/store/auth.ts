"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface User {
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      login: async (email) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password: "mock" }),
          });
          if (!res.ok) { set({ isLoading: false }); return false; }
          const data = await res.json();
          set({ user: { name: data.name || email.split("@")[0], email }, isLoading: false });
          return true;
        } catch {
          set({ isLoading: false });
          return false;
        }
      },
      register: async (name, email) => {
        set({ isLoading: true });
        try {
          const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password: "mock" }),
          });
          if (!res.ok) { set({ isLoading: false }); return false; }
          set({ user: { name, email }, isLoading: false });
          return true;
        } catch {
          set({ isLoading: false });
          return false;
        }
      },
      logout: () => set({ user: null }),
    }),
    { name: "nocturne-auth" }
  )
);