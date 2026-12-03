"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/products";
import { RecentlyViewedSection } from "@/components/RecentlyViewedSection";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isHydrated,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [giftWrap, setGiftWrap] = useState(true);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const discount = promoApplied ? Math.round(cartSubtotal * 0.1) : 0;
  const shipping = cartSubtotal >= 4999 || cartSubtotal === 0 ? 0 : 199;
  const total = Math.max(0, cartSubtotal - discount + shipping);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "LOWKEY10") {
      setPromoApplied(true);
    }
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 lg:px-12">
        <div className="h-12 w-64 animate-pulse bg-beige/60" />
        <div className="mt-8 h-64 w-full animate-pulse bg-beige/40" />
      </div>
    );
  }

  return (
    <>
      <section className="bg-ivory py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
            Maison Checkout
          </p>
          <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
            Your Atelier Bag ({cartCount})
          </h1>

          {checkoutDone ? (
            <div className="mt-10 border border-burgundy/20 bg-beige/35 p-10 text-center">
              <CheckCircle2
                className="mx-auto h-10 w-10 text-burgundy"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <h2 className="mt-4 font-serif text-3xl text-charcoal">
                Your Order Reservation Is Confirmed
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal/75">
                Thank you for choosing LOWKEY. Your formulations are being prepared in our temperature-controlled atelier with complimentary botanical samples.
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex h-12 items-center gap-2 bg-burgundy px-8 text-xs font-medium uppercase tracking-[0.18em] text-champagne hover:bg-burgundy-dark"
              >
                <span>Continue Exploring</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : cart.length === 0 ? (
            <div className="mt-12 border border-beige bg-beige/25 px-6 py-20 text-center">
              <ShoppingBag
                className="mx-auto h-10 w-10 text-burgundy/65"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              <h2 className="mt-4 font-serif text-3xl text-charcoal">
                Your bag is currently empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/65">
                Discover our clinically verified serums, barrier creams, longevity supplements, and quiet beauty staples.
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex h-12 items-center gap-2 bg-burgundy px-8 text-xs font-medium uppercase tracking-[0.18em] text-champagne hover:bg-burgundy-dark"
              >
                <span>Explore Formulations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Line Items */}
              <div className="lg:col-span-8">
                <ul className="divide-y divide-beige border-t border-b border-beige">
                  {cart.map((item) => (
                    <li
                      key={`${item.productId}-${item.variantId}`}
                      className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        className="relative h-32 w-24 shrink-0 overflow-hidden bg-beige/40"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                          <Link
                            href={`/product/${item.slug}`}
                            className="font-serif text-2xl text-charcoal hover:text-burgundy"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-xs text-charcoal/65">
                            {item.variantLabel}
                          </p>
                          <p className="mt-1 text-xs text-charcoal/50">
                            {formatINR(item.price)} each
                          </p>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="inline-flex h-10 items-center border border-beige bg-ivory">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity - 1
                                )
                              }
                              className="inline-flex h-full w-9 items-center justify-center text-charcoal hover:text-burgundy"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-sm font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.variantId,
                                  item.quantity + 1
                                )
                              }
                              className="inline-flex h-full w-9 items-center justify-center text-charcoal hover:text-burgundy"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="w-24 text-right font-serif text-xl text-charcoal">
                            {formatINR(item.price * item.quantity)}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.productId, item.variantId)
                            }
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex h-9 w-9 items-center justify-center text-charcoal/50 hover:text-burgundy"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Complimentary Gift Wrap Option */}
                <label className="mt-6 flex cursor-pointer items-center justify-between border border-beige bg-beige/25 p-5">
                  <div className="flex items-center gap-3.5">
                    <Gift
                      className="h-5 w-5 text-burgundy"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        Complimentary Atelier Ivory Keepsake Box &amp; Ribbon
                      </p>
                      <p className="text-xs text-charcoal/65">
                        Hand-wrapped in textured linen paper with wax seal
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="h-4 w-4 accent-burgundy"
                  />
                </label>
              </div>

              {/* Order Summary */}
              <aside className="lg:col-span-4">
                <div className="border border-beige bg-beige/30 p-7">
                  <h2 className="font-serif text-2xl text-charcoal">
                    Order Summary
                  </h2>

                  <dl className="mt-6 space-y-3 border-b border-charcoal/10 pb-6 text-sm">
                    <div className="flex justify-between">
                      <dt className="text-charcoal/70">Subtotal</dt>
                      <dd className="font-medium">{formatINR(cartSubtotal)}</dd>
                    </div>
                    {promoApplied && (
                      <div className="flex justify-between text-burgundy">
                        <dt>Atelier Privilege (LOWKEY10)</dt>
                        <dd>-{formatINR(discount)}</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-charcoal/70">Express Shipping</dt>
                      <dd>{shipping === 0 ? "Complimentary" : formatINR(shipping)}</dd>
                    </div>
                  </dl>

                  {/* Promo Code */}
                  <form onSubmit={handleApplyPromo} className="mt-5">
                    <label
                      htmlFor="promo-code"
                      className="block text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal/70"
                    >
                      Privilege Code (Try LOWKEY10)
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="promo-code"
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="LOWKEY10"
                        className="h-11 flex-1 border border-beige bg-ivory px-3.5 text-xs uppercase tracking-wider text-charcoal focus:border-burgundy focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="h-11 border border-burgundy px-4 text-[11px] font-medium uppercase tracking-[0.14em] text-burgundy transition-colors hover:bg-burgundy hover:text-champagne"
                      >
                        Apply
                      </button>
                    </div>
                  </form>

                  <div className="mt-6 flex items-baseline justify-between border-t border-charcoal/10 pt-5">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-charcoal/75">
                      Estimated Total
                    </span>
                    <span className="font-serif text-3xl text-burgundy">
                      {formatINR(total)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      clearCart();
                      setCheckoutDone(true);
                    }}
                    className="mt-6 flex h-13 w-full items-center justify-center bg-burgundy text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
                  >
                    Complete Atelier Order
                  </button>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      <RecentlyViewedSection />
    </>
  );
}
