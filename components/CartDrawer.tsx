"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/products";

const FREE_SHIPPING_THRESHOLD = 4999;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isCartDrawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isCartDrawerOpen && dialog.open) {
      dialog.close();
    }
  }, [isCartDrawerOpen]);

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );
  const progressPercent = Math.min(
    100,
    Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-drawer-title"
      onClose={closeCartDrawer}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeCartDrawer();
      }}
      className="my-0 mr-0 ml-auto h-dvh max-h-none w-[min(27rem,94vw)] max-w-none border-l border-beige bg-ivory p-0 text-charcoal shadow-2xl"
    >
      <div className="flex h-full flex-col justify-between">
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between border-b border-beige px-6 py-5">
            <div>
              <h1
                id="cart-drawer-title"
                className="font-serif text-2xl text-charcoal"
              >
                Atelier Bag ({cartCount})
              </h1>
            </div>
            <button
              type="button"
              autoFocus
              onClick={closeCartDrawer}
              aria-label="Close shopping bag"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-beige/60"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          {/* Complimentary Shipping Meter */}
          <div className="border-b border-beige/80 bg-beige/30 px-6 py-3.5">
            <p className="text-xs text-charcoal/80">
              {remainingForFreeShipping === 0
                ? "You have unlocked complimentary Atelier Express Shipping & gift wrapping."
                : `Add ${formatINR(remainingForFreeShipping)} more for complimentary Express Shipping.`}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden bg-beige">
              <div
                className="h-full bg-burgundy transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-beige/50 text-burgundy">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.3} aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-2xl text-charcoal">
                Your Atelier Bag is empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-charcoal/65">
                Explore our clinical skincare, healthcare reserves, and quiet luxury beauty formulations.
              </p>
              <Link
                href="/shop"
                onClick={closeCartDrawer}
                className="mt-6 inline-flex h-11 items-center justify-center bg-burgundy px-7 text-xs font-medium uppercase tracking-[0.18em] text-champagne hover:bg-burgundy-dark"
              >
                Explore Formulations
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-4 border-b border-beige/70 pb-5"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeCartDrawer}
                    className="relative h-24 w-19 shrink-0 overflow-hidden bg-beige/40"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="76px"
                      fetchPriority="low"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCartDrawer}
                          className="font-serif text-lg leading-snug text-charcoal hover:text-burgundy"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-charcoal/60">
                          {item.variantLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.variantId)
                        }
                        aria-label={`Remove ${item.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-charcoal/50 transition-colors hover:text-burgundy"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-8 items-center border border-beige">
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
                          className="inline-flex h-full w-8 items-center justify-center text-charcoal hover:text-burgundy"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium">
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
                          className="inline-flex h-full w-8 items-center justify-center text-charcoal hover:text-burgundy"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-charcoal">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-beige bg-ivory px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-charcoal/70">
                Subtotal
              </span>
              <span className="font-serif text-2xl text-charcoal">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <p className="mt-1 text-xs text-charcoal/55">
              Complimentary botanical samples included with every order.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5">
              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="flex h-12 items-center justify-center bg-burgundy text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
              >
                Review Bag & Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
