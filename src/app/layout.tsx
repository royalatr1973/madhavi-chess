import type { Metadata } from "next";
import { Baloo_2, Inter, Noto_Sans_Symbols_2 } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingBar } from "@/components/FloatingBar";
import { site } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const chessFont = Noto_Sans_Symbols_2({ variable: "--font-chess", subsets: ["symbols"], weight: "400", preload: false });
const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} – ${site.tagline}`, template: `%s – ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${baloo.variable} ${chessFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:font-bold">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          <Suspense fallback={<div className="py-32" />}>{children}</Suspense>
        </main>
        <FloatingBar />
        <Footer />
      </body>
    </html>
  );
}
