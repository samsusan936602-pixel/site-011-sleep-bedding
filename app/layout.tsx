import type { Metadata } from "next";
import { Lora, Mulish } from "next/font/google";
import "./globals.css";
import { LocalAccountProvider } from "@/components/LocalAccountProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ToastProvider } from "@/components/ui/Toast";

const displayFont = Lora({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const bodyFont = Mulish({ variable: "--font-body", subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://janizorvex.com"),
  title: "JANI ZORVEX — Sleep & Bedding Accessories",
  description: "Pillows, weighted blankets, sleep masks, bedding sets, mattress toppers, and sleep accessories. Materials and specs listed on every product page.",
  openGraph: { title: "JANI ZORVEX — Sleep & Bedding Accessories", description: "Pillows, weighted blankets, sleep masks, bedding sets, and more.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <ToastProvider>
          <LocalAccountProvider />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
          <div className="noise-overlay" />
        </ToastProvider>
      </body>
    </html>
  );
}