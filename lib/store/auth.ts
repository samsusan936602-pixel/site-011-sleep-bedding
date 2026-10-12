"use client";
import { create } from "zustand";
import { createLocalAccount, signInLocalAccount, readLocalSession, clearLocalSession, deleteLocalAccount } from "@/lib/local-account";
interface User { name: string; email: string }
interface AuthState {
  user: User | null; isLoading: boolean; error: string;
  hydrate: () => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void; deleteAccount: () => void;
}
export const useAuthStore = create<AuthState>((set, get) => ({
  user: null, isLoading: false, error: "",
  hydrate: () => { try { set({ user: readLocalSession() }); } catch { set({ user: null }); } },
  login: async (email, password) => {
    set({ isLoading: true, error: "" });
    try { set({ user: await signInLocalAccount(email, password) }); return true; }
    catch (error) { set({ error: error instanceof Error ? error.message : "Unable to sign in on this browser." }); return false; }
    finally { set({ isLoading: false }); }
  },
  register: async (name, email, password) => {
    set({ isLoading: true, error: "" });
    try { set({ user: await createLocalAccount(name, email, password) }); return true; }
    catch (error) { set({ error: error instanceof Error ? error.message : "Unable to save an account. Check browser storage settings." }); return false; }
    finally { set({ isLoading: false }); }
  },
  logout: () => { clearLocalSession(); set({ user: null }); },
  deleteAccount: () => { const user = get().user; if (user) deleteLocalAccount(user.email); set({ user: null }); },
}));
