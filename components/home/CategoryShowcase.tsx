import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { EditorialReveal, EditorialStaggerGrid, EditorialStaggerItem } from "@/components/MotionPrimitives";

export function CategoryShowcase() {
  const pillars = CATEGORIES.slice(0, 3);
  const subCategories = CATEGORIES.slice(3);

  return (
    <section
      aria-labelledby="categories-heading"
      className="bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
              Curated Architecture
            </p>
            <h2
              id="categories-heading"
              className="mt-2 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            >
              Shop by Category
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/70">
            Three foundational maison pillars supported by targeted daily rituals across cleansing, brightening, barrier repair, sun defense, hair vitality, and cellular wellness.
          </p>
        </EditorialReveal>

        {/* Three Primary Maison Pillars */}
        <EditorialStaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {pillars.map((cat) => (
            <EditorialStaggerItem key={cat.slug}>
              <Link
                href={cat.href}
                className="group relative block aspect-[3/4] overflow-hidden bg-beige/40"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/85 via-burgundy-dark/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-champagne">
                  <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-champagne/80">
                    {cat.tagline}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <h3 className="font-serif text-3xl text-ivory">
                      {cat.name}
                    </h3>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/35 transition-colors group-hover:bg-champagne group-hover:text-burgundy-dark">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-champagne/80 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </Link>
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGrid>

        {/* Six Targeted Ritual Categories */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {subCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className="group flex flex-col border border-beige bg-ivory p-3 transition-colors hover:border-burgundy hover:bg-beige/30"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-beige/35">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 16vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-serif text-lg text-charcoal group-hover:text-burgundy">
                  {cat.name}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-charcoal/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-burgundy"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-0.5 text-[11px] text-charcoal/55 line-clamp-1">
                {cat.tagline}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
