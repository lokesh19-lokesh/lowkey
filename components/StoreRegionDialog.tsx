"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  Lock,
  RotateCcw,
  Truck,
  X,
} from "lucide-react";
import { RegionCode, useStore } from "@/context/StoreContext";

interface StoreRegion {
  code: RegionCode;
  name: string;
  flag: string;
  currency: string;
  domain: string;
  city: string;
  /** Pin coordinates on 520x300 world map viewBox */
  pinX: number;
  pinY: number;
}

const STORE_REGIONS: StoreRegion[] = [
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    currency: "INR ₹",
    domain: "lowkey-maison.in",
    city: "Bengaluru Atelier",
    pinX: 368,
    pinY: 148,
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    currency: "USD $",
    domain: "lowkey-maison.com",
    city: "New York Salon",
    pinX: 122,
    pinY: 112,
  },
  {
    code: "EU",
    name: "European Union",
    flag: "🇪🇺",
    currency: "EUR €",
    domain: "eu.lowkey-maison.com",
    city: "Paris Flagship",
    pinX: 256,
    pinY: 96,
  },
  {
    code: "UK",
    name: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP £",
    domain: "uk.lowkey-maison.com",
    city: "London Atelier",
    pinX: 244,
    pinY: 84,
  },
  {
    code: "CH",
    name: "Switzerland",
    flag: "🇨🇭",
    currency: "CHF",
    domain: "ch.lowkey-maison.com",
    city: "Zurich Lab",
    pinX: 266,
    pinY: 98,
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    currency: "AED",
    domain: "ae.lowkey-maison.com",
    city: "Dubai Boutique",
    pinX: 332,
    pinY: 136,
  },
  {
    code: "SG",
    name: "Singapore",
    flag: "🇸🇬",
    currency: "SGD S$",
    domain: "sg.lowkey-maison.com",
    city: "Singapore Lounge",
    pinX: 406,
    pinY: 174,
  },
];

// Clean dotted world map silhouette grid (48 cols x 22 rows mapped to 520x300)
const MAP_ROWS = [
  "................................................",
  ".....XXXXXX...........XXXX..XXXXXXXXXX..........",
  "....XXXXXXXXX........XXXXXX.XXXXXXXXXXXXXXX.....",
  "...XXXXXXXXXXX......XXXXXXXXXXXXXXXXXXXXXXXXX...",
  "...XXXXXXXXXXX......XXXXXXXXXXXXXXXXXXXXXXXXX...",
  "....XXXXXXXXX.......XXXXXXXXXXXXXXXXXXXXXXXX....",
  ".....XXXXXXX.........XXXXXX.XXXXXXXXXXXXXX......",
  "......XXXXX..........XXXXX..XXXXXXXXXXXXX.......",
  ".......XXX............XXXXXXXXXXXXXXXXX.........",
  "........X.............XXXXXXXXXXXXXXXX..........",
  ".........XX...........XXXXXXXXXXXXXXX...........",
  "........XXXXX..........XXXXXXXXXXXXX............",
  ".......XXXXXX...........XXXXXXXXXX..............",
  ".......XXXXXXX..........XXXXXXXXX...............",
  "........XXXXXX...........XXXXXXX.......XX.......",
  "........XXXXX.............XXXXX.......XXXX......",
  ".........XXXX.............XXXX........XXXX......",
  ".........XXX...............XX..........XX.......",
  "..........XX....................................",
  "................................................",
];

function detectVisitorRegion(): RegionCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Calcutta") || tz.includes("Kolkata") || tz.includes("Asia/Delhi")) return "IN";
    if (tz.includes("Zurich")) return "CH";
    if (tz.includes("London")) return "UK";
    if (tz.includes("Dubai")) return "AE";
    if (tz.includes("Singapore")) return "SG";
    if (tz.startsWith("Europe/")) return "EU";
    if (tz.startsWith("America/")) return "US";
  } catch {
    // fallback below
  }
  return "IN";
}

export function StoreRegionDialog() {
  const pathname = usePathname();
  const selectId = useId();
  const {
    selectedRegion,
    isHydrated,
    isRegionModalOpen,
    openRegionModal,
    closeRegionModal,
    selectRegion,
  } = useStore();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const autoShownRef = useRef(false);

  const detectedCode = useMemo<RegionCode>(() => {
    if (!isHydrated) return "IN";
    return detectVisitorRegion();
  }, [isHydrated]);

  const [draftCode, setDraftCode] = useState<RegionCode>("IN");

  // Auto-open on Home page right after LogoPreloader completes if region not yet confirmed
  useEffect(() => {
    if (!isHydrated || pathname !== "/" || selectedRegion || autoShownRef.current) {
      return;
    }
    const timer = setTimeout(() => {
      autoShownRef.current = true;
      setDraftCode(detectedCode);
      openRegionModal();
    }, 2000);
    return () => clearTimeout(timer);
  }, [isHydrated, pathname, selectedRegion, detectedCode, openRegionModal]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isRegionModalOpen && !dialog.open) {
      try {
        dialog.showModal();
      } catch {
        // Fallback if already open
      }
    } else if (!isRegionModalOpen && dialog.open) {
      dialog.close();
    }
  }, [isRegionModalOpen]);

  const detectedRegion =
    STORE_REGIONS.find((r) => r.code === detectedCode) ?? STORE_REGIONS[0];
  const activeRegion =
    STORE_REGIONS.find((r) => r.code === (selectedRegion ?? draftCode)) ??
    detectedRegion;

  const mapDots = useMemo(() => {
    const dots: { cx: number; cy: number; key: string }[] = [];
    const cols = MAP_ROWS[0].length;
    const rows = MAP_ROWS.length;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (MAP_ROWS[r][c] === "X") {
          dots.push({
            key: `${r}-${c}`,
            cx: 26 + c * 9.8,
            cy: 28 + r * 11.8,
          });
        }
      }
    }
    return dots;
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="store-welcome-title"
      onClose={closeRegionModal}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isOutside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (isOutside) closeRegionModal();
      }}
      className="m-auto w-[min(56rem,94vw)] max-h-[92dvh] overflow-y-auto rounded-xl border border-beige bg-ivory p-0 text-charcoal shadow-[0_32px_80px_rgba(36,32,32,0.28)]"
    >
      <div className="relative flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          autoFocus
          onClick={closeRegionModal}
          aria-label="Close store selector"
          className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full text-charcoal/70 transition-colors hover:bg-beige/60 hover:text-burgundy"
        >
          <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: Welcome & Store Controls */}
          <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 md:col-span-6">
            <div>
              <Image
                src="/images/lowkey-logo-burgundy.png"
                alt="LOWKEY"
                width={132}
                height={44}
                className="h-8 w-auto object-contain"
              />
            </div>

            <h1
              id="store-welcome-title"
              className="mt-5 font-serif text-3xl leading-tight text-burgundy-dark sm:text-4xl"
            >
              Welcome to LOWKEY!
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">
              It looks like you are visiting us from{" "}
              <span className="font-semibold text-burgundy underline decoration-burgundy/40 underline-offset-4">
                {detectedRegion.name}
              </span>
              . Please select your store for the best experience.
            </p>

            {/* Country / Region Select */}
            <div className="mt-6">
              <label htmlFor={selectId} className="visually-hidden">
                Select your country or store region
              </label>
              <div className="relative">
                <Globe
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-burgundy/75"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <select
                  id={selectId}
                  value={draftCode}
                  onChange={(e) => setDraftCode(e.target.value as RegionCode)}
                  className="h-12 w-full appearance-none rounded-lg border border-charcoal/20 bg-ivory pr-10 pl-11 text-sm font-medium text-charcoal transition-colors hover:border-burgundy focus:border-burgundy focus:outline-none"
                >
                  {STORE_REGIONS.map((region) => (
                    <option key={region.code} value={region.code}>
                      {region.flag} {region.name} ({region.currency})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-burgundy"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={() => selectRegion(draftCode)}
              className="mt-3.5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-burgundy px-6 text-xs font-medium uppercase tracking-[0.16em] text-champagne transition-colors hover:bg-burgundy-dark"
            >
              <span>Continue to Store</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* "or" Divider */}
            <div className="my-5 flex items-center gap-3 text-xs text-charcoal/45">
              <span className="h-[1px] flex-1 bg-beige" />
              <span>or</span>
              <span className="h-[1px] flex-1 bg-beige" />
            </div>

            {/* Stay on Website Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => selectRegion(detectedRegion.code)}
                className="inline-flex items-center gap-2 font-medium text-burgundy transition-colors hover:text-burgundy-dark hover:underline underline-offset-4"
              >
                <span aria-hidden="true">{detectedRegion.flag}</span>
                <span>Stay on this website</span>
              </button>

              <span className="inline-flex items-center gap-1.5 text-charcoal/65">
                <Globe className="h-3.5 w-3.5 text-burgundy/70" aria-hidden="true" />
                <span>{activeRegion.domain}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Dotted World Map */}
          <div className="relative flex flex-col items-center justify-center border-t border-beige bg-beige/35 px-4 py-6 sm:px-6 md:col-span-6 md:border-t-0 md:border-l">
            <svg
              viewBox="0 0 520 290"
              role="img"
              aria-label={`LOWKEY global boutique map highlighting ${activeRegion.name}`}
              className="w-full max-w-[440px] select-none"
            >
              {/* Dotted Continents */}
              <g fill="#B69F93" fillOpacity="0.45">
                {mapDots.map((d) => (
                  <circle key={d.key} cx={d.cx} cy={d.cy} r="2.35" />
                ))}
              </g>

              {/* Subtle Focal Halo around Active Region */}
              <circle
                cx={activeRegion.pinX}
                cy={activeRegion.pinY}
                r="34"
                fill="#500C1B"
                fillOpacity="0.09"
                stroke="#500C1B"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              <circle
                cx={activeRegion.pinX}
                cy={activeRegion.pinY}
                r="17"
                fill="#500C1B"
                fillOpacity="0.16"
              />

              {/* Interactive Store Hub Pins */}
              {STORE_REGIONS.map((region) => {
                const isSelected = region.code === activeRegion.code;
                return (
                  <g
                    key={region.code}
                    transform={`translate(${region.pinX}, ${region.pinY})`}
                    onClick={() => setDraftCode(region.code)}
                    className="cursor-pointer"
                  >
                    <title>{`${region.name} — ${region.city}`}</title>
                    <path
                      d="M0,-16 C-5.5,-16 -10,-11.5 -10,-6 C-10,1.2 0,11 0,11 C0,11 10,1.2 10,-6 C10,-11.5 5.5,-16 0,-16 Z"
                      fill={isSelected ? "#500C1B" : "#7B4450"}
                      transform={isSelected ? "scale(1.18)" : "scale(0.88)"}
                    />
                    <circle
                      cx="0"
                      cy={isSelected ? -7 : -5.3}
                      r={isSelected ? 3.2 : 2.3}
                      fill="#F6E8CC"
                    />
                  </g>
                );
              })}
            </svg>

            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy/80">
              {activeRegion.flag} {activeRegion.city} · {activeRegion.currency}
            </p>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div className="grid grid-cols-2 gap-3 border-t border-beige bg-ivory px-6 py-4 text-xs text-charcoal/80 sm:grid-cols-4 sm:px-10">
          <div className="flex items-center gap-2">
            <Truck
              className="h-4 w-4 shrink-0 text-burgundy"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Express Atelier Shipping</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-burgundy"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Clinical Purity Verified</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock
              className="h-4 w-4 shrink-0 text-burgundy"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Encrypted Checkout</span>
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw
              className="h-4 w-4 shrink-0 text-burgundy"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>30-Day Ritual Returns</span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
