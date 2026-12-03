import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuickViewDialog } from "@/components/QuickViewDialog";
import { SearchDialog } from "@/components/SearchDialog";
import { CartDrawer } from "@/components/CartDrawer";
import { ToastBanner } from "@/components/ToastBanner";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LOWKEY — Luxury Skincare, Clinical Healthcare & Quiet Beauty",
    template: "%s | LOWKEY",
  },
  description:
    "LOWKEY is an international luxury skincare, clinical healthcare, and editorial beauty maison crafting bio-available formulations in UV-filtered burgundy glass.",
  keywords: [
    "LOWKEY",
    "luxury skincare",
    "clinical healthcare",
    "vitamin c serum",
    "ceramide moisturizer",
    "mineral sunscreen",
    "quiet luxury beauty",
  ],
  openGraph: {
    title: "LOWKEY — Luxury Skincare, Clinical Healthcare & Quiet Beauty",
    description:
      "Bio-available skincare, clinical longevity healthcare, and breathable editorial beauty.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-ivory font-sans text-charcoal">
        <StoreProvider>
          <a href="#main-content" className="skip-link visually-hidden">
            Skip to main content
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <Footer />
          <QuickViewDialog />
          <SearchDialog />
          <CartDrawer />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
