import React from "react";
import { FlaskConical, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { WHY_CHOOSE_PILLARS } from "@/data/editorial";
import { EditorialReveal, EditorialStaggerGrid, EditorialStaggerItem } from "@/components/MotionPrimitives";

const ICONS = [ShieldCheck, Leaf, FlaskConical, Sparkles];

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-beige py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-burgundy">
              The Atelier Standard
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2 font-serif text-4xl leading-tight text-charcoal sm:text-5xl"
            >
              Why Choose LOWKEY
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
            Every batch undergoes clinical stability verification, heavy-metal screening, and dermatologist tolerance testing prior to release.
          </p>
        </EditorialReveal>

        <EditorialStaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <EditorialStaggerItem key={pillar.number}>
                <div className="flex h-full flex-col justify-between border border-charcoal/10 bg-ivory p-7 transition-colors hover:border-burgundy/40">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl text-burgundy/45">
                        {pillar.number}
                      </span>
                      <Icon
                        className="h-5 w-5 text-burgundy"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl text-charcoal">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                      {pillar.description}
                    </p>
                  </div>
                  <p className="mt-8 border-t border-beige pt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy">
                    {pillar.metric}
                  </p>
                </div>
              </EditorialStaggerItem>
            );
          })}
        </EditorialStaggerGrid>
      </div>
    </section>
  );
}
