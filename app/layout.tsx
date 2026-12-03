import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuickViewDialog } from "@/components/QuickViewDialog";
import { SearchDialog } from "@/components/SearchDialog";
import { CartDrawer } from "@/components/CartDrawer";
import { ToastBanner } from "@/components/ToastBanner";
import { StoreRegionDialog } from "@/components/StoreRegionDialog";

const cormorant = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-300-normal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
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
          <StoreRegionDialog />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
