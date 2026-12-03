"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, Heart, Plus, Star } from "lucide-react";
import { Product, formatINR } from "@/data/products";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  indexLabel?: string;
}

export function ProductCard({
  product,
  priority = false,
  indexLabel,
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView, isHydrated } =
    useStore();
  const wishlisted = isHydrated && isWishlisted(product.id);

  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-beige/80 bg-ivory p-2.5 sm:p-3.5 transition-all duration-500 hover:-translate-y-1.5 hover:border-burgundy/35 hover:shadow-[0_22px_48px_rgba(80,12,27,0.1)]">
      {/* Studio Image Stage */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#F4EDE3]">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 23vw"
            loading={priority ? "eager" : "lazy"}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        </Link>

        {/* Subtle Inner Architectural Hairline on Hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-md border border-burgundy/0 transition-all duration-500 group-hover:border-burgundy/18"
        />

        {/* Top Left Badge + Optional Index */}
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5">
          {indexLabel && (
            <span className="rounded-full bg-burgundy/90 px-2 py-0.5 text-[10px] font-medium tracking-[0.12em] text-champagne backdrop-blur-xs">
              {indexLabel}
            </span>
          )}
          {product.badge && (
            <span className="rounded-full bg-ivory/95 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-burgundy shadow-xs backdrop-blur-xs">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute top-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-xs transition-all duration-200 ${
            wishlisted
              ? "border-burgundy bg-burgundy text-champagne shadow-sm"
              : "border-charcoal/10 bg-ivory/90 text-charcoal hover:border-burgundy hover:text-burgundy"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? "fill-champagne" : ""}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>

        {/* Luxury Action Bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-2 opacity-100 sm:opacity-0 sm:translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
          <button
            type="button"
            onClick={() => addToCart(product, product.variants[0]?.id, 1)}
            className="flex-1 inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full bg-burgundy px-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-champagne shadow-md transition-colors hover:bg-burgundy-dark"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-beige bg-ivory/95 text-charcoal shadow-md transition-colors hover:border-burgundy hover:text-burgundy"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Editorial Product Typography & INR Price */}
      <div className="mt-4 flex flex-1 flex-col justify-between px-1 pb-1">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-serif text-lg sm:text-xl leading-snug text-charcoal">
              <Link
                href={`/product/${product.slug}`}
                className="transition-colors hover:text-burgundy"
              >
                {product.name}
              </Link>
            </h3>
            <div className="shrink-0 text-right">
              <span className="font-serif text-lg sm:text-xl font-medium text-burgundy">
                {formatINR(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="block text-[11px] text-charcoal/45 line-through">
                  {formatINR(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>

          <p className="mt-1 text-xs leading-relaxed text-charcoal/65 line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        {/* Shade Swatches / Volume & Rating Footer */}
        <div className="mt-3.5 flex items-center justify-between border-t border-beige/70 pt-2.5 text-[11px] text-charcoal/60">
          {product.variants.some((v) => v.swatchColor) ? (
            <div className="flex items-center gap-1.5" aria-label="Available shades">
              {product.variants.map((variant) => (
                <span
                  key={variant.id}
                  title={variant.label}
                  className="h-3.5 w-3.5 rounded-full border border-charcoal/20"
                  style={{ backgroundColor: variant.swatchColor }}
                />
              ))}
              <span className="ml-1">{product.variants.length} shades</span>
            </div>
          ) : (
            <span className="truncate pr-2">{product.variants[0]?.label}</span>
          )}
          <span className="inline-flex shrink-0 items-center gap-1 font-medium text-charcoal/75">
            <Star
              className="h-3 w-3 fill-burgundy text-burgundy"
              aria-hidden="true"
            />
            {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}
