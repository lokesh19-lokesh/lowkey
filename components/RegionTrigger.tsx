"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const LABELS: Record<string, string> = {
  IN: "🇮🇳 India (INR)",
  US: "🇺🇸 United States (USD)",
  UK: "🇬🇧 United Kingdom (GBP)",
  EU: "🇪🇺 European Union (EUR)",
  CH: "🇨🇭 Switzerland (CHF)",
  AE: "🇦🇪 UAE (AED)",
  SG: "🇸🇬 Singapore (SGD)",
};

export function RegionTrigger() {
  const { selectedRegion, isHydrated, openRegionModal } = useStore();

  return (
    <button
      type="button"
      onClick={openRegionModal}
      className="inline-flex items-center gap-2 border border-champagne/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-champagne/85 transition-colors hover:border-champagne hover:text-champagne"
    >
      <Globe className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
      <span>
        {isHydrated && selectedRegion
          ? LABELS[selectedRegion]
          : "Select Store Region"}
      </span>
    </button>
  );
}
