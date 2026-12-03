import React, { Suspense } from "react";
import Image from "next/image";
import { CategorySlug } from "@/data/categories";
import { CatalogView } from "@/components/CatalogView";
import { NewsletterSection } from "@/components/NewsletterSection";

interface PillarPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  pillar: "skincare" | "healthcare" | "beauty";
  allowedCategories: CategorySlug[];
  clinicalNote: string;
}

export function PillarPageShell({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  pillar,
  allowedCategories,
  clinicalNote,
}: PillarPageShellProps) {
  return (
    <>
      <section className="border-b border-beige bg-beige/35">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-burgundy">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-serif text-5xl leading-[1.06] text-charcoal sm:text-6xl">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-charcoal/75 sm:text-base">
              {description}
            </p>
            <div className="mt-7 border-l-2 border-burgundy pl-4">
              <p className="text-xs uppercase tracking-[0.16em] text-burgundy">
                Formulation Standard
              </p>
              <p className="mt-1 text-sm text-charcoal/80">{clinicalNote}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] max-h-[460px] w-full overflow-hidden bg-beige">
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="h-96 bg-ivory" />}>
        <CatalogView
          allowedCategories={allowedCategories}
          lockToPillar={pillar}
        />
      </Suspense>

      <NewsletterSection />
    </>
  );
}
