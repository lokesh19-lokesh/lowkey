import React from "react";
import type { Metadata } from "next";
import { PillarPageShell } from "@/components/PillarPageShell";

export const metadata: Metadata = {
  title: "Skincare Architecture",
  description:
    "Clinical serums, ceramide barrier creams, microbiome gel cleansers, and invisible mineral SPF 50+.",
};

export default function SkincarePage() {
  return (
    <PillarPageShell
      eyebrow="Maison Pillar 01"
      title="Skincare Architecture"
      description="Targeted dermal protocols calibrated to physiological pH and housed in light-shielding burgundy glass. From 15% stabilized L-ascorbic acid to 5-ceramide lipid emulsions."
      image="/images/collection-skincare.jpg"
      imageAlt="LOWKEY luxury skincare vessels on travertine stone"
      pillar="skincare"
      allowedCategories={[
        "skincare",
        "face-wash",
        "vitamin-c-serum",
        "moisturizers",
        "sunscreen",
      ]}
      clinicalNote="Dermatologist tolerance tested · Non-comedogenic · Fragrance-free and silicone-free."
    />
  );
}
