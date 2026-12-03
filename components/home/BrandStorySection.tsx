import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialReveal } from "@/components/MotionPrimitives";

export function BrandStorySection() {
  return (
    <section
      aria-labelledby="brand-story-heading"
      className="dark-surface bg-burgundy text-champagne py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <EditorialReveal className="order-2 lg:order-1 lg:col-span-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-champagne/75">
            The Maison Story
          </p>
          <h2
            id="brand-story-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl lg:text-[54px]"
          >
            Born Between Clinical{" "}
            <span className="italic text-champagne">Precision</span> &amp; Quiet Ritual.
          </h2>
          <blockquote className="mt-7 border-l border-champagne/35 pl-5 font-serif text-2xl italic leading-snug text-champagne/95">
            &ldquo;True luxury never shouts. It lives in the calm integrity of what touches your skin and enters your bloodstream.&rdquo;
          </blockquote>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-champagne/80 sm:text-base">
            Founded by clinical pharmacologists and formulation aesthetes, LOWKEY bridges hospital-grade dermal science with the unhurried sensibility of European apothecaries. Every formula omits decorative noise in favor of peer-reviewed active concentrations.
          </p>

          <div className="mt-9">
            <Link
              href="/about"
              className="inline-flex h-12 items-center gap-2.5 border border-champagne/40 px-8 text-xs font-medium uppercase tracking-[0.18em] text-champagne transition-colors hover:bg-champagne hover:text-burgundy-dark"
            >
              <span>Read Our Story</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </EditorialReveal>

        <EditorialReveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-burgundy-dark">
            <Image
              src="/images/brand-story-atelier.jpg"
              alt="LOWKEY apothecary atelier ceramic vessel on natural limestone and linen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="object-cover"
            />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
