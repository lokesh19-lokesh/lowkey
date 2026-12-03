import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";

const RITUAL_HIGHLIGHTS = [
  "Step 01 — Silk Amino Purifying Gel Wash (pH 5.2)",
  "Step 02 — Aurelia 15% Vitamin C + Ferulic Radiance Elixir",
  "Step 03 — Velvet 5-Ceramide Barrier Repair Emulsion",
  "Step 04 — Lumière Invisible Mineral Veil SPF 50+",
];

export function FeaturedSkincareSection() {
  return (
    <section
      aria-labelledby="featured-skincare-heading"
      className="border-t border-beige bg-beige/35 py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Asymmetric Editorial Still Life */}
        <EditorialReveal className="lg:col-span-6">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-beige">
            <Image
              src="/images/collection-skincare.jpg"
              alt="LOWKEY Featured Skincare Collection architectural bottles on travertine"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="object-cover"
            />
          </div>
        </EditorialReveal>

        {/* Editorial Copy */}
        <EditorialReveal delay={0.1} className="lg:col-span-6 lg:pl-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
            Featured Skincare Collection
          </p>
          <h2
            id="featured-skincare-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] text-charcoal sm:text-5xl lg:text-[54px]"
          >
            The Cellular Barrier{" "}
            <span className="italic text-burgundy">Architecture</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
            Engineered to restore skin resilience rather than overwhelm it. Our four-step clinical skincare collection layers stabilized L-ascorbic antioxidants beneath skin-identical ceramides and sheer mineral UV protection.
          </p>

          <ul className="mt-8 space-y-3 border-y border-charcoal/10 py-6">
            {RITUAL_HIGHLIGHTS.map((step) => (
              <li
                key={step}
                className="flex items-center gap-3 text-sm text-charcoal/85"
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-burgundy text-champagne">
                  <Check className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/product/complete-atelier-barrier-ritual"
              className="inline-flex h-12 items-center gap-2.5 bg-burgundy px-8 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-burgundy-dark"
            >
              <span>Shop the Trio (₹6,450)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/skincare"
              className="inline-flex h-12 items-center border border-charcoal/25 px-7 text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              View All Skincare
            </Link>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
