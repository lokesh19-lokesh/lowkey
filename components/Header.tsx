"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowRight,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { MEGA_MENU_COLUMNS } from "@/data/editorial";
import { PRODUCTS } from "@/data/products";

const NAV_LINKS = [
  { label: "Shop All", href: "/shop", hasMega: true },
  { label: "Skincare", href: "/skincare", hasMega: false },
  { label: "Healthcare", href: "/healthcare", hasMega: false },
  { label: "Beauty", href: "/beauty", hasMega: false },
  { label: "Our Story", href: "/about", hasMega: false },
  { label: "Contact", href: "/contact", hasMega: false },
];

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const { cartCount, wishlist, isHydrated, openCartDrawer, openSearch } =
    useStore();

  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const megaOpen = megaOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const megaTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  const handleMegaEnter = () => {
    if (megaTimeoutRef.current) clearTimeout(megaTimeoutRef.current);
    setMegaOpenPath(pathname);
  };

  const handleMegaLeave = () => {
    megaTimeoutRef.current = setTimeout(() => setMegaOpenPath(null), 160);
  };

  const spotlightProduct = PRODUCTS[0];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-beige shadow-[0_6px_28px_rgba(36,32,32,0.05)]"
          : "bg-ivory/90 backdrop-blur-sm border-b border-beige/70"
      }`}
      onMouseLeave={handleMegaLeave}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Left: Mobile Trigger + Primary Desktop Navigation */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMobileOpenPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-beige/60 lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              if (item.hasMega) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={handleMegaEnter}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={megaOpen}
                      className={`inline-flex items-center gap-1 py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                        isActive || megaOpen
                          ? "text-burgundy"
                          : "text-charcoal/85 hover:text-burgundy"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? "text-burgundy after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-burgundy"
                      : "text-charcoal/85 hover:text-burgundy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center: LOWKEY Brand Mark */}
        <Link
          href="/"
          aria-label="LOWKEY Home"
          className="flex items-center justify-center py-1 transition-opacity hover:opacity-85"
        >
          <Image
            src="/images/lowkey-logo-burgundy.png"
            alt="LOWKEY"
            width={168}
            height={52}
            priority
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Right: Search, Wishlist, Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search formulations"
            className="inline-flex h-10 items-center gap-2 rounded-full px-2.5 sm:px-3 text-xs font-medium tracking-[0.14em] uppercase text-charcoal transition-colors hover:bg-beige/60 hover:text-burgundy"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden md:inline">Search</span>
          </button>

          <Link
            href="/wishlist"
            aria-label={`Saved wishlist (${isHydrated ? wishlist.length : 0} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-beige/60 hover:text-burgundy"
          >
            <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden="true" />
            {isHydrated && wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-medium text-champagne">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Open shopping bag (${isHydrated ? cartCount : 0} items)`}
            className="relative inline-flex h-10 items-center gap-2 rounded-full border border-charcoal/15 bg-ivory px-3.5 text-xs font-medium tracking-[0.14em] uppercase text-charcoal transition-all hover:border-burgundy hover:bg-burgundy hover:text-champagne"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy/10 px-1 text-[10px] font-semibold text-burgundy">
              {isHydrated ? cartCount : 0}
            </span>
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={handleMegaEnter}
            onMouseLeave={handleMegaLeave}
            className="hidden lg:block absolute inset-x-0 top-full border-b border-beige bg-ivory/98 backdrop-blur-lg shadow-[0_24px_48px_rgba(36,32,32,0.09)]"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-10">
              {MEGA_MENU_COLUMNS.map((col, idx) => (
                <div
                  key={col.heading}
                  className={idx === 0 ? "col-span-3" : "col-span-5"}
                >
                  <p className="mb-4 text-[11px] font-medium tracking-[0.2em] uppercase text-burgundy/75">
                    {col.heading}
                  </p>
                  <ul
                    className={
                      idx === 1
                        ? "grid grid-cols-2 gap-x-6 gap-y-3"
                        : "space-y-3"
                    }
                  >
                    {col.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setMegaOpenPath(null)}
                          className="group block py-0.5"
                        >
                          <span className="font-serif text-lg text-charcoal transition-colors group-hover:text-burgundy">
                            {link.label}
                          </span>
                          <span className="block text-xs text-charcoal/60">
                            {link.note}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Mega Menu Editorial Spotlight */}
              <div className="col-span-4 border-l border-beige pl-8">
                <p className="mb-3 text-[11px] font-medium tracking-[0.2em] uppercase text-burgundy/75">
                  Atelier Signature
                </p>
                <Link
                  href={`/product/${spotlightProduct.slug}`}
                  onClick={() => setMegaOpenPath(null)}
                  className="group flex items-center gap-5 rounded-sm bg-beige/40 p-4 transition-colors hover:bg-beige/70"
                >
                  <div className="relative h-28 w-22 shrink-0 overflow-hidden bg-ivory">
                    <Image
                      src={spotlightProduct.images[0]}
                      alt={spotlightProduct.name}
                      fill
                      sizes="88px"
                      fetchPriority="low"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-burgundy">
                      Bestseller
                    </span>
                    <h3 className="mt-1 font-serif text-xl leading-snug text-charcoal">
                      {spotlightProduct.name}
                    </h3>
                    <p className="mt-1 text-xs text-charcoal/70 line-clamp-2">
                      {spotlightProduct.subtitle}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-burgundy">
                      Explore Ritual
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer (<dialog> modal per Modern Web Guidance) */}
      <dialog
        ref={mobileDialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClose={() => setMobileOpenPath(null)}
        onClick={(e) => {
          if (e.target === mobileDialogRef.current) setMobileOpenPath(null);
        }}
        className="m-0 h-dvh max-h-none w-[min(22rem,88vw)] max-w-none border-0 bg-ivory p-0 text-charcoal shadow-2xl"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-beige px-6 py-5">
              <Image
                src="/images/lowkey-logo-burgundy.png"
                alt="LOWKEY"
                width={132}
                height={42}
                className="h-6 w-auto object-contain"
              />
              <button
                type="button"
                autoFocus
                onClick={() => setMobileOpenPath(null)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-beige/70"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile primary" className="px-6 py-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpenPath(null)}
                      className="flex items-center justify-between border-b border-beige/60 py-3.5 font-serif text-2xl text-charcoal transition-colors hover:text-burgundy"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-4 w-4 text-burgundy/70"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <p className="mb-3 text-[11px] font-medium tracking-[0.2em] uppercase text-burgundy/80">
                  Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Face Wash", href: "/shop?category=face-wash" },
                    { label: "Vitamin C Serum", href: "/shop?category=vitamin-c-serum" },
                    { label: "Moisturizers", href: "/shop?category=moisturizers" },
                    { label: "Sunscreen", href: "/shop?category=sunscreen" },
                    { label: "Hair Care", href: "/shop?category=hair-care" },
                    { label: "Wellness", href: "/shop?category=wellness" },
                  ].map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      onClick={() => setMobileOpenPath(null)}
                      className="border border-beige bg-beige/30 px-3 py-1.5 text-xs tracking-wide text-charcoal hover:border-burgundy hover:text-burgundy"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          </div>

          <div className="border-t border-beige bg-beige/35 px-6 py-5">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
              <Link
                href="/wishlist"
                onClick={() => setMobileOpenPath(null)}
                className="text-charcoal hover:text-burgundy"
              >
                Wishlist ({isHydrated ? wishlist.length : 0})
              </Link>
              <Link
                href="/cart"
                onClick={() => setMobileOpenPath(null)}
                className="text-burgundy font-medium"
              >
                Atelier Bag ({isHydrated ? cartCount : 0})
              </Link>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
