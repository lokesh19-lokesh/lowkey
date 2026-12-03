"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, Heart, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView, isHydrated } =
    useStore();
  const wishlisted = isHydrated && isWishlisted(product.id);

  return (
    <article className="group relative flex flex-col">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-beige/40">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            loading={priority ? "eager" : "lazy"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Subtle Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 bg-ivory/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy backdrop-blur-xs">
            {product.badge}
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className={`absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-xs transition-all duration-200 ${
            wishlisted
              ? "border-burgundy bg-burgundy text-champagne"
              : "border-charcoal/10 bg-ivory/88 text-charcoal hover:border-burgundy hover:text-burgundy"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${wishlisted ? "fill-champagne" : ""}`}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </button>

        {/* Editorial Hover / Touch Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 sm:opacity-0 sm:translate-y-1.5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
          <button
            type="button"
            onClick={() => addToCart(product, product.variants[0]?.id, 1)}
            className="flex-1 inline-flex h-10 items-center justify-center gap-1.5 bg-burgundy px-3 text-[11px] font-medium uppercase tracking-[0.15em] text-champagne transition-colors hover:bg-burgundy-dark"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/15 bg-ivory/95 text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Product Copy */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl leading-snug text-charcoal">
              <Link
                href={`/product/${product.slug}`}
                className="transition-colors hover:text-burgundy"
              >
                {product.name}
              </Link>
            </h3>
            <div className="shrink-0 text-right">
              <span className="text-sm font-medium text-charcoal">
                ${product.price}
              </span>
              {product.compareAtPrice && (
                <span className="ml-1.5 text-xs text-charcoal/45 line-through">
                  ${product.compareAtPrice}
                </span>
              )}
            </div>
          </div>

          <p className="mt-1 text-xs leading-relaxed text-charcoal/65 line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        {/* Shade Swatches or Volume Metadata */}
        <div className="mt-3 flex items-center justify-between text-[11px] text-charcoal/55">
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
              <span className="ml-1">
                {product.variants.length} shades
              </span>
            </div>
          ) : (
            <span>{product.variants[0]?.label}</span>
          )}
          <span className="uppercase tracking-[0.12em]">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>
      </div>
    </article>
  );
}
