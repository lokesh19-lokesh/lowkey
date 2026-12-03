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
  /** Pin coordinates (lat/lon projected to 540x280 viewBox) */
  pinX: number;
  pinY: number;
  /** Spotlight lens center on 540x280 viewBox */
  focusX: number;
  focusY: number;
  /** Country / region silhouette path in 540x280 viewBox */
  silhouettePath: string;
}

const STORE_REGIONS: StoreRegion[] = [
  {
    code: "IN",
    name: "India",
    flag: "🇮🇳",
    currency: "INR ₹",
    domain: "lowkey-maison.in",
    city: "Bengaluru Atelier",
    pinX: 373.7,
    pinY: 136.6,
    focusX: 378,
    focusY: 121,
    silhouettePath:
      "M368.6,95.9 L374.0,98.1 L376.4,103.2 L378.6,107.2 L382.1,110.9 L388.9,111.6 L389.9,113.0 L391.3,114.0 L393.6,111.3 L397.9,109.2 L401.7,110.8 L399.3,113.0 L397.7,116.9 L395.7,119.8 L394.7,118.3 L392.9,115.7 L391.1,115.0 L389.7,117.4 L390.0,121.5 L387.0,123.2 L384.6,125.8 L380.3,130.6 L377.6,136.6 L376.9,141.2 L373.6,145.0 L371.7,141.9 L369.7,136.8 L368.1,132.3 L366.9,126.1 L366.6,121.9 L363.6,123.2 L361.4,120.7 L360.7,118.1 L364.0,116.6 L364.3,112.8 L368.3,107.7 L369.7,103.4 L368.4,100.0 Z",
  },
  {
    code: "US",
    name: "United States",
    flag: "🇺🇸",
    currency: "USD $",
    domain: "lowkey-maison.com",
    city: "New York Salon",
    pinX: 157.1,
    pinY: 89.2,
    focusX: 128,
    focusY: 94,
    silhouettePath:
      "M84.7,76.0 L95.7,75.0 L114.3,75.0 L127.1,75.0 L135.7,76.7 L144.3,80.1 L154.3,83.6 L162.9,81.9 L167.1,78.4 L167.1,81.9 L162.9,87.0 L157.1,89.6 L154.3,97.2 L147.1,105.8 L148.3,115.7 L145.0,111.8 L141.4,107.5 L134.3,108.9 L124.0,114.3 L120.0,109.2 L110.7,104.4 L99.3,103.2 L95.6,103.2 L90.7,99.8 L88.0,94.2 L85.4,87.0 Z",
  },
  {
    code: "EU",
    name: "European Union",
    flag: "🇪🇺",
    currency: "EUR €",
    domain: "eu.lowkey-maison.com",
    city: "Paris Flagship",
    pinX: 266.2,
    pinY: 75.3,
    focusX: 271,
    focusY: 79,
    silhouettePath:
      "M250.0,95.5 L250.0,85.3 L260.0,85.3 L256.4,76.2 L265.7,71.6 L275.0,66.5 L282.9,66.5 L290.0,66.5 L294.3,69.9 L294.3,76.7 L288.6,80.1 L282.9,81.9 L280.0,87.0 L275.7,83.6 L267.9,85.3 L260.0,95.5 Z",
  },
  {
    code: "UK",
    name: "United Kingdom",
    flag: "🇬🇧",
    currency: "GBP £",
    domain: "uk.lowkey-maison.com",
    city: "London Atelier",
    pinX: 261.0,
    pinY: 69.5,
    focusX: 260,
    focusY: 67,
    silhouettePath:
      "M254.3,73.3 L265.0,71.6 L265.0,68.2 L260.0,59.6 L254.0,59.6 L255.4,66.5 Z",
  },
  {
    code: "CH",
    name: "Switzerland",
    flag: "🇨🇭",
    currency: "CHF",
    domain: "ch.lowkey-maison.com",
    city: "Zurich Lab",
    pinX: 277.0,
    pinY: 78.8,
    focusX: 275,
    focusY: 79,
    silhouettePath:
      "M271.4,79.8 L273.6,77.4 L276.6,77.6 L277.9,79.1 L275.6,80.5 L273.1,80.3 Z",
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    flag: "🇦🇪",
    currency: "AED",
    domain: "ae.lowkey-maison.com",
    city: "Dubai Boutique",
    pinX: 341.8,
    pinY: 115.7,
    focusX: 340,
    focusY: 117,
    silhouettePath:
      "M336.6,117.6 L340.7,116.9 L343.3,114.3 L343.3,117.4 L341.7,120.0 L338.0,119.5 Z",
  },
  {
    code: "SG",
    name: "Singapore",
    flag: "🇸🇬",
    currency: "SGD S$",
    domain: "sg.lowkey-maison.com",
    city: "Singapore Lounge",
    pinX: 411.2,
    pinY: 156.5,
    focusX: 411,
    focusY: 156,
    silhouettePath:
      "M408.2,153.5 L414.2,153.5 L414.2,159.5 L408.2,159.5 Z",
  },
];

// Geographically projected equirectangular dotted world map (86 cols x 41 rows -> 540x280 viewBox)
const MAP_ROWS = [
  "...........................XXXXXXXXXX.................................................",
  ".........................XXXXXXXXXXXX...........................XXX...................",
  "...........XXXXXXXX........XXXXXXXXX........................XXXXXXXXXXXXXXXXXX........",
  "..XXXXXXXXXXXXXXXXXXXX......XXXXXX............XXXXX....XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.",
  ".XXXXXXXXXXXXXXXXXXXXXX.....XXXXX...........XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.",
  ".XXXXXXXXXXXXXXXXXXXXXX......XXX............XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX...",
  ".XXX....XXXXXXXXXXXXXXXXXXX.................XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX....XX....",
  ".........XXXXXXXXXXXXXXXXXXX............XX..XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.........",
  "..........XXXXXXXXXXXXXXXXXX............XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.........",
  "...........XXXXXXXXXXXXXXXXX.............XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..........",
  "...........XXXXXXXXXXXXXXX...............XXXXXXXX...XXXXXXXXXXXXXXXXXXXXXXX...........",
  "...........XXXXXXXXXXXXXX...............XXX..XXXX.XXXXXXXXXXXXXXXXXXXXXXXX..X.........",
  "............XXXXXXXXXXXX................XX.....X..XXXXXXXXXXXXXXXXXXXXXX.X..X.........",
  "............XXXXXXXXXXX.................XXXXX.....XXXXXXXXXXXXXXXXXXXXX....X..........",
  "..............XXXXXXXX..................XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..............",
  "..............XXXXXX...................XXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXX..............",
  "...............XXX....................XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..............",
  "................XX..X.XX..............XXXXXXXXXXXXXXXXXXX..XXXXXXXXX..................",
  ".................XXXX.................XXXXXXXXXXXXXXXXX.....XXX..XXXX.................",
  "...................XX.................XXXXXXXXXXXXXX.X......XX....XXX...X.............",
  ".....................X..XX............XXXXXXXXXXXXXXXX......X.....XX....X.............",
  "......................XXXXXX...........XXXXXXXXXXXXXXX.............X..................",
  ".......................XXXXXX..............XXXXXXXXXXX.............X..X...............",
  ".......................XXXXXXX..............XXXXXXXXX................XX...............",
  "......................XXXXXXXXXX............XXXXXXXX...............X.XX...............",
  "......................XXXXXXXXXXX...........XXXXXXXX................XX................",
  ".......................XXXXXXXXXX............XXXXXXX..................................",
  ".......................XXXXXXXXXX............XXXXXXX......................XX.X........",
  "........................XXXXXXXXX............XXXXXX..X..................XXXXXX........",
  "........................XXXXXXXX.............XXXXXX..X.................XXXXXXXX.......",
  "........................XXXXXXXX.............XXXXX...X................XXXXXXXXX.......",
  "........................XXXXXXX...............XXXX....................XXXXXXXXX.......",
  "........................XXXXXX................XXX.....................XXXXXXXXXX......",
  "........................XXXXX.................XXX.....................XX..XXXXX.......",
  "........................XXXX................................................XXX......X",
  "........................XXX.........................................................X.",
  "........................XXX...........................................................",
  "........................XX............................................................",
  "........................XX............................................................",
  "........................X.............................................................",
  "......................................................................................",
];

function detectVisitorRegion(): RegionCode {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (
      tz.includes("Calcutta") ||
      tz.includes("Kolkata") ||
      tz.includes("Asia/Delhi")
    ) {
      return "IN";
    }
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

  const [draftCode, setDraftCode] = useState<RegionCode | null>(null);

  // Auto-open on Home page right after LogoPreloader completes if region not yet confirmed
  useEffect(() => {
    if (
      !isHydrated ||
      pathname !== "/" ||
      selectedRegion ||
      autoShownRef.current
    ) {
      return;
    }
    const timer = setTimeout(() => {
      autoShownRef.current = true;
      openRegionModal();
    }, 2000);
    return () => clearTimeout(timer);
  }, [isHydrated, pathname, selectedRegion, openRegionModal]);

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

  const handleClose = () => {
    setDraftCode(null);
    closeRegionModal();
  };

  const handleConfirmRegion = (code: RegionCode) => {
    setDraftCode(null);
    selectRegion(code);
  };

  const activeCode = draftCode ?? selectedRegion ?? detectedCode;
  const detectedRegion =
    STORE_REGIONS.find((r) => r.code === detectedCode) ?? STORE_REGIONS[0];
  const activeRegion =
    STORE_REGIONS.find((r) => r.code === activeCode) ?? detectedRegion;

  const mapDots = useMemo(() => {
    const dots: { cx: number; cy: number; key: string }[] = [];
    const cols = MAP_ROWS[0].length;
    const rows = MAP_ROWS.length;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (MAP_ROWS[r][c] === "X") {
          dots.push({
            key: `${r}-${c}`,
            cx: Number((22 + c * 5.8).toFixed(1)),
            cy: Number((24 + r * 5.8).toFixed(1)),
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
      onClose={handleClose}
      onClick={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isOutside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (isOutside) handleClose();
      }}
      className="m-auto w-[min(56rem,94vw)] max-h-[92dvh] overflow-y-auto rounded-2xl border border-beige bg-ivory p-0 text-charcoal shadow-[0_32px_80px_rgba(36,32,32,0.28)]"
    >
      <div className="relative flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          autoFocus
          onClick={handleClose}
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
                  value={activeCode}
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
              onClick={() => handleConfirmRegion(activeCode)}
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
                onClick={() => handleConfirmRegion(detectedRegion.code)}
                className="inline-flex items-center gap-2 font-medium text-burgundy transition-colors hover:text-burgundy-dark hover:underline underline-offset-4"
              >
                <span aria-hidden="true">{detectedRegion.flag}</span>
                <span>Stay on this website</span>
              </button>

              <span className="inline-flex items-center gap-1.5 text-charcoal/65">
                <Globe
                  className="h-3.5 w-3.5 text-burgundy/70"
                  aria-hidden="true"
                />
                <span>{activeRegion.domain}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Geographically Accurate Dotted World Map + Active Silhouette */}
          <div className="relative flex flex-col items-center justify-center border-t border-beige bg-beige/30 px-4 py-6 sm:px-6 md:col-span-6 md:border-t-0 md:border-l">
            <svg
              viewBox="0 0 540 280"
              role="img"
              aria-label={`LOWKEY global boutique map highlighting ${activeRegion.name}`}
              className="w-full max-w-[460px] select-none"
            >
              {/* Dotted World Map */}
              <g fill="#B9A59B" fillOpacity="0.46">
                {mapDots.map((d) => (
                  <circle key={d.key} cx={d.cx} cy={d.cy} r="1.85" />
                ))}
              </g>

              {/* Circular Magnifying Spotlight Halo around Active Region */}
              <circle
                cx={activeRegion.focusX}
                cy={activeRegion.focusY}
                r="38"
                fill="#500C1B"
                fillOpacity="0.08"
                stroke="#500C1B"
                strokeOpacity="0.28"
                strokeWidth="1.1"
              />
              <circle
                cx={activeRegion.focusX}
                cy={activeRegion.focusY}
                r="26"
                fill="#FAF7F1"
                fillOpacity="0.65"
              />

              {/* Highlighted Active Country / Region Silhouette */}
              <path
                d={activeRegion.silhouettePath}
                fill="#500C1B"
                fillOpacity="0.92"
                stroke="#FAF7F1"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />

              {/* Secondary Global Atelier Markers (Compact dots to avoid crowding Europe) */}
              {STORE_REGIONS.filter((r) => r.code !== activeRegion.code).map(
                (region) => (
                  <g
                    key={region.code}
                    transform={`translate(${region.pinX}, ${region.pinY})`}
                    onClick={() => setDraftCode(region.code)}
                    className="cursor-pointer transition-transform hover:scale-125"
                  >
                    <title>{`${region.name} — ${region.city}`}</title>
                    <circle
                      cx="0"
                      cy="0"
                      r="5.5"
                      fill="#500C1B"
                      fillOpacity="0.14"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="3.2"
                      fill="#7B4450"
                      stroke="#FAF7F1"
                      strokeWidth="1"
                    />
                  </g>
                )
              )}

              {/* Active Selected Boutique Teardrop Pin */}
              <g
                transform={`translate(${activeRegion.pinX}, ${activeRegion.pinY})`}
                className="pointer-events-none"
              >
                <title>{`${activeRegion.name} — ${activeRegion.city}`}</title>
                <path
                  d="M0,-18 C-6.2,-18 -11,-13.2 -11,-7 C-11,1.2 0,10.5 0,10.5 C0,10.5 11,1.2 11,-7 C11,-13.2 6.2,-18 0,-18 Z"
                  fill="#3A0712"
                  stroke="#F6E8CC"
                  strokeWidth="1.2"
                  transform="scale(0.95) translate(0, -10.5)"
                />
                <circle cx="0" cy="-16.5" r="3" fill="#F6E8CC" />
              </g>
            </svg>

            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy/85">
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
