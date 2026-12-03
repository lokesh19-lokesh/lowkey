"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Minus, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function QuickViewDialog() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openCartDrawer,
  } = useStore();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (quickViewProduct) {
      setSelectedVariantId(quickViewProduct.variants[0]?.id ?? "");
      setQuantity(1);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [quickViewProduct]);

  const activeVariant =
    quickViewProduct?.variants.find((v) => v.id === selectedVariantId) ??
    quickViewProduct?.variants[0];

  const wishlisted = quickViewProduct
    ? isWishlisted(quickViewProduct.id)
    : false;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) closeQuickView();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quick-view-title"
      onClose={closeQuickView}
      onClick={handleBackdropClick}
      className="m-auto w-[min(56rem,94vw)] max-h-[90dvh] border border-beige bg-ivory p-0 text-charcoal shadow-2xl"
    >
      {quickViewProduct && (
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Photography */}
          <div className="relative aspect-[3/4] md:col-span-5 md:aspect-auto md:min-h-[460px] bg-beige/40">
            <Image
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              fill
              sizes="(max-width: 768px) 94vw, 420px"
              fetchPriority="low"
              className="object-cover"
            />
          </div>

          {/* Right Details */}
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-burgundy/80">
                    {quickViewProduct.pillar}
                  </p>
                  <h1
                    id="quick-view-title"
                    className="mt-1 font-serif text-3xl leading-tight text-charcoal"
                  >
                    {quickViewProduct.name}
                  </h1>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={closeQuickView}
                  aria-label="Close quick view"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-beige text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <p className="mt-1 text-sm text-charcoal/70">
                {quickViewProduct.subtitle}
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-2xl text-burgundy">
                  ${activeVariant?.price ?? quickViewProduct.price}
                </span>
                {quickViewProduct.compareAtPrice && (
                  <span className="text-sm text-charcoal/45 line-through">
                    ${quickViewProduct.compareAtPrice}
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                {quickViewProduct.shortDescription}
              </p>

              {/* Variants */}
              <div className="mt-6">
                <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/70">
                  Select Format / Shade
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.variants.map((variant) => {
                    const selected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-colors ${
                          selected
                            ? "border-burgundy bg-burgundy text-champagne"
                            : "border-beige bg-ivory text-charcoal hover:border-burgundy"
                        }`}
                      >
                        {variant.swatchColor && (
                          <span
                            className="h-3 w-3 rounded-full border border-charcoal/20"
                            style={{ backgroundColor: variant.swatchColor }}
                          />
                        )}
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 space-y-4 border-t border-beige pt-6">
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 items-center border border-beige bg-ivory">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="inline-flex h-full w-10 items-center justify-center text-charcoal hover:text-burgundy"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center text-sm font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="inline-flex h-full w-10 items-center justify-center text-charcoal hover:text-burgundy"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, activeVariant?.id, quantity);
                    closeQuickView();
                    openCartDrawer();
                  }}
                  className="flex-1 h-12 bg-burgundy px-6 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
                >
                  Add to Atelier Bag
                </button>

                <button
                  type="button"
                  onClick={() =>
                    toggleWishlist(quickViewProduct.id, quickViewProduct.name)
                  }
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  aria-pressed={wishlisted}
                  className={`inline-flex h-12 w-12 items-center justify-center border transition-colors ${
                    wishlisted
                      ? "border-burgundy bg-burgundy text-champagne"
                      : "border-beige text-charcoal hover:border-burgundy hover:text-burgundy"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${wishlisted ? "fill-champagne" : ""}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <Link
                href={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-burgundy hover:underline underline-offset-4"
              >
                <span>View Full Clinical Profile & Ritual</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
