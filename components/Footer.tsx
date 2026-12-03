import React from "react";
import Link from "next/link";
import Image from "next/image";
import { RegionTrigger } from "@/components/RegionTrigger";

const FOOTER_COLUMNS = [
  {
    title: "Formulations",
    links: [
      { label: "Shop All Rituals", href: "/shop" },
      { label: "Skincare Architecture", href: "/skincare" },
      { label: "Clinical Healthcare", href: "/healthcare" },
      { label: "Quiet Beauty", href: "/beauty" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Face Wash", href: "/shop?category=face-wash" },
      { label: "Vitamin C Serum", href: "/shop?category=vitamin-c-serum" },
      { label: "Moisturizers", href: "/shop?category=moisturizers" },
      { label: "Sunscreen", href: "/shop?category=sunscreen" },
      { label: "Hair Care & Wellness", href: "/shop?category=hair-care" },
    ],
  },
  {
    title: "The Maison",
    links: [
      { label: "Our Philosophy", href: "/about" },
      { label: "Atelier Concierge", href: "/contact" },
      { label: "Saved Wishlist", href: "/wishlist" },
      { label: "Shopping Bag", href: "/cart" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="dark-surface bg-burgundy-dark text-champagne border-t border-champagne/15">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Maison Identity */}
          <div className="lg:col-span-5">
            <Link href="/" aria-label="LOWKEY Home" className="inline-block">
              <Image
                src="/images/lowkey-logo-champagne.png"
                alt="LOWKEY"
                width={190}
                height={60}
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-champagne/80">
              Luxury skincare, clinical healthcare, and quiet editorial beauty—crafted in small, stability-verified batches for discerning daily rituals.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.18em] text-champagne/65">
              <span>Paris · Zurich · Bengaluru</span>
              <span>ISO-22716 Atelier</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-champagne/65">
                  {col.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-champagne/90 transition-colors hover:text-champagne hover:underline underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-champagne/15 pt-8 text-xs text-champagne/60 sm:flex-row sm:items-center">
          <p>© 2026 LOWKEY Maison de Beauté &amp; Santé. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <RegionTrigger />
            <p className="tracking-[0.14em] uppercase text-[11px]">
              Quiet Luxury · Clinical Integrity
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
