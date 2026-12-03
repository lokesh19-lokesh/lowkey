import React from "react";
import type { Metadata } from "next";
import { PillarPageShell } from "@/components/PillarPageShell";

export const metadata: Metadata = {
  title: "Clinical Healthcare & Longevity",
  description:
    "Physician-formulated cellular wellness, NAD+ precursors, marine omega lipids, and trace electrolytes.",
};

export default function HealthcarePage() {
  return (
    <PillarPageShell
      eyebrow="Maison Pillar 02"
      title="Clinical Healthcare"
      description="Preventive longevity and inner-to-outer nourishment formulated alongside clinical specialists. Every batch is third-party assayed for potency and zero heavy metals."
      image="/images/cat-healthcare.jpg"
      imageAlt="LOWKEY clinical healthcare dropper bottle, supplement jar, and golden omega capsules"
      pillar="healthcare"
      allowedCategories={["healthcare", "wellness"]}
      clinicalNote="ISO-22716 & GMP certified · Heavy-metal screened · Bio-available liposomal delivery."
    />
  );
}
