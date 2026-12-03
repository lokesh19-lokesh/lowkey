import React from "react";
import type { Metadata } from "next";
import { PillarPageShell } from "@/components/PillarPageShell";

export const metadata: Metadata = {
  title: "Quiet Luxury Beauty",
  description:
    "Serum-infused skin veils, peptide lip elixirs, and botanical hair vitality treatments.",
};

export default function BeautyPage() {
  return (
    <PillarPageShell
      eyebrow="Maison Pillar 03"
      title="Quiet Beauty"
      description="Second-skin colour treatments and botanical strand elixirs designed to nourish rather than mask. Luminous mineral pigments suspended in active skincare essences."
      image="/images/cat-beauty.jpg"
      imageAlt="LOWKEY luminous skin veil and burgundy beauty vessels"
      pillar="beauty"
      allowedCategories={["beauty", "hair-care"]}
      clinicalNote="78% active treatment base · Plant-derived pigments · Silicone-free mirror finish."
    />
  );
}
