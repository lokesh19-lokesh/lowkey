"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TESTIMONIALS } from "@/data/editorial";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const prefersReduced = useReducedMotion();

  const current = TESTIMONIALS[active];

  const prev = () =>
    setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-beige bg-beige/40 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy/80">
            Clientele Perspectives
          </p>
          <h2 id="testimonials-heading" className="visually-hidden">
            Customer Testimonials
          </h2>

          <div className="mt-6 flex justify-center">
            <Quote
              className="h-7 w-7 text-burgundy/35"
              strokeWidth={1.2}
              aria-hidden="true"
            />
          </div>

          <div className="mt-6 min-h-[180px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <blockquote className="font-serif text-2xl italic leading-relaxed text-charcoal sm:text-3xl lg:text-4xl">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-8">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-burgundy">
                    {current.author}
                  </p>
                  <p className="mt-1 text-xs text-charcoal/65">
                    {current.role} · Ritual: {current.ritual}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={`Testimonial by ${item.author}`}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === active
                      ? "w-7 bg-burgundy"
                      : "w-2 bg-charcoal/25 hover:bg-burgundy/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/20 text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
