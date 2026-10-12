"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/lib/store/auth";
export function LocalAccountProvider() {
  useEffect(() => {
    const hydrate = () => useAuthStore.getState().hydrate();
    hydrate();
    window.addEventListener("storage", hydrate);
    return () => window.removeEventListener("storage", hydrate);
  }, []);
  return null;
}
