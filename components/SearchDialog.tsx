"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatINR } from "@/data/products";

const TRENDING_QUERIES = [
  "Vitamin C",
  "Ceramide",
  "SPF 50",
  "Hair Oil",
  "Collagen",
  "Lip Elixir",
];

export function SearchDialog() {
  const { isSearchOpen, closeSearch } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isSearchOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isSearchOpen && dialog.open) {
      dialog.close();
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.pillar.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-modal-title"
      onClose={closeSearch}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeSearch();
      }}
      className="mx-auto mt-12 mb-auto w-[min(52rem,94vw)] max-h-[84dvh] border border-beige bg-ivory p-0 text-charcoal shadow-2xl"
    >
      <div className="flex flex-col max-h-[84dvh]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-beige px-6 py-4">
          <h1 id="search-modal-title" className="visually-hidden">
            Search LOWKEY formulations
          </h1>
          <Search
            className="h-5 w-5 shrink-0 text-burgundy"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <label htmlFor="global-product-search" className="visually-hidden">
            Search skincare, healthcare, and beauty formulations
          </label>
          <input
            id="global-product-search"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search serums, ceramide creams, mineral SPF, wellness..."
            className="w-full bg-transparent py-2 text-base text-charcoal placeholder:text-charcoal/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-charcoal hover:bg-beige/60"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Trending Queries */}
        <div className="border-b border-beige/70 px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/55">
              Curated:
            </span>
            {TRENDING_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="border border-beige bg-beige/30 px-2.5 py-1 text-xs text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto px-6 py-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy/80">
              {query.trim()
                ? `${results.length} Formulation${results.length === 1 ? "" : "s"} Found`
                : "Atelier Highlights"}
            </p>
            <Link
              href={
                query.trim()
                  ? `/shop?q=${encodeURIComponent(query.trim())}`
                  : "/shop"
              }
              onClick={closeSearch}
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-burgundy hover:underline underline-offset-4"
            >
              <span>View in Shop</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-2xl text-charcoal">
                No formulations matched &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-charcoal/65">
                Try searching by ingredient such as Vitamin C, Ceramide, or Squalane.
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="group flex items-center gap-4 border border-beige/80 bg-ivory p-3 transition-colors hover:border-burgundy hover:bg-beige/25"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-beige/40">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="64px"
                        fetchPriority="low"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-burgundy/80">
                        {product.category.replace("-", " ")}
                      </p>
                      <h2 className="truncate font-serif text-lg text-charcoal">
                        {product.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-charcoal/80">
                        {formatINR(product.price)}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
