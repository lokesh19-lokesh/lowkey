export interface FloatingIngredient {
  id: string;
  src: string;
  alt: string;
  /** Explicit desktop Tailwind positioning & sizing classes (with lg:/xl: prefixes) */
  desktopClass: string;
  /** Explicit mobile Tailwind positioning & sizing classes (omit to hide on mobile) */
  mobileClass?: string;
  /** Depth parallax multiplier */
  depth: number;
  /** Gentle float duration in seconds */
  floatDuration: number;
  /** Base rotation in degrees */
  rotate: number;
  /** Layer order relative to central product */
  layer: "back" | "front";
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  categoryLabel: string;
  giantWord: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  productSlug: string;
  productImage: string;
  productAlt: string;
  theme: "dark" | "light";
  bgColor: string;
  spotlightColor: string;
  wipeColor: string;
  giantTextColor: string;
  particleColor: string;
  ingredients: FloatingIngredient[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "skincare",
    indexLabel: "01",
    categoryLabel: "Ritual 01 · Pure Cleanser",
    giantWord: "SKINCARE",
    headline: "Your Skin. Your Ritual.",
    description: "Discover the beauty of everyday skincare with LOWKEY.",
    ctaLabel: "EXPLORE SKINCARE",
    ctaHref: "/skincare",
    productSlug: "silk-amino-purifying-wash",
    productImage: "/images/hero/slide-skincare-bottle-branded.png",
    productAlt:
      "LOWKEY Silk Amino Purifying Face Wash bottle surrounded by aloe vera and fresh water droplets",
    theme: "dark",
    bgColor: "#500C1B",
    spotlightColor:
      "radial-gradient(circle at 50% 48%, rgba(246, 232, 204, 0.16) 0%, rgba(80, 12, 27, 0.25) 42%, rgba(58, 7, 18, 0.92) 85%)",
    wipeColor: "#3A0712",
    giantTextColor: "rgba(246, 232, 204, 0.11)",
    particleColor: "rgba(246, 232, 204, 0.45)",
    ingredients: [
      {
        id: "aloe-left",
        src: "/images/hero/aloe-leaf.png",
        alt: "",
        desktopClass: "lg:w-36 xl:w-44 lg:-left-24 lg:top-6",
        mobileClass: "w-20 -left-4 top-4",
        depth: 1.4,
        floatDuration: 6.2,
        rotate: -24,
        layer: "back",
      },
      {
        id: "aloe-right",
        src: "/images/hero/aloe-leaf.png",
        alt: "",
        desktopClass: "lg:w-32 xl:w-40 lg:-right-24 lg:bottom-10",
        mobileClass: "w-20 -right-4 bottom-8",
        depth: 1.2,
        floatDuration: 7.1,
        rotate: 28,
        layer: "front",
      },
      {
        id: "drop-top",
        src: "/images/hero/water-droplet.png",
        alt: "",
        desktopClass: "lg:w-14 xl:w-16 lg:-right-6 lg:top-10",
        mobileClass: "w-10 right-2 top-3",
        depth: 1.8,
        floatDuration: 4.8,
        rotate: 8,
        layer: "front",
      },
      {
        id: "drop-low",
        src: "/images/hero/water-droplet.png",
        alt: "",
        desktopClass: "lg:w-12 xl:w-14 lg:-left-14 lg:bottom-16",
        depth: 1.6,
        floatDuration: 5.5,
        rotate: -12,
        layer: "front",
      },
      {
        id: "leaf-back",
        src: "/images/hero/botanical-leaf.png",
        alt: "",
        desktopClass: "lg:w-28 xl:w-36 lg:-right-16 lg:top-28",
        depth: 0.9,
        floatDuration: 6.8,
        rotate: 42,
        layer: "back",
      },
    ],
  },
  {
    id: "vitamin-c",
    indexLabel: "02",
    categoryLabel: "Ritual 02 · Radiance Elixir",
    giantWord: "VITAMIN C",
    headline: "Glow Beyond Ordinary.",
    description: "Discover your next skincare essential with LOWKEY.",
    ctaLabel: "DISCOVER SERUMS",
    ctaHref: "/shop?category=vitamin-c-serum",
    productSlug: "aurelia-vitamin-c-elixir",
    productImage: "/images/hero/slide-vitaminc-serum-branded.png",
    productAlt:
      "LOWKEY Aurelia Vitamin C glass dropper serum bottle surrounded by fresh orange slices and citrus leaves",
    theme: "light",
    bgColor: "#F6E8CC",
    spotlightColor:
      "radial-gradient(circle at 50% 48%, rgba(255, 252, 245, 0.85) 0%, rgba(246, 232, 204, 0.55) 48%, rgba(232, 221, 206, 0.95) 90%)",
    wipeColor: "#E8DDCE",
    giantTextColor: "rgba(80, 12, 27, 0.085)",
    particleColor: "rgba(218, 138, 34, 0.42)",
    ingredients: [
      {
        id: "orange-right",
        src: "/images/hero/orange-slice.png",
        alt: "",
        desktopClass: "lg:w-36 xl:w-44 lg:-right-24 lg:top-10",
        mobileClass: "w-20 -right-4 top-5",
        depth: 1.4,
        floatDuration: 6.4,
        rotate: 16,
        layer: "back",
      },
      {
        id: "orange-left",
        src: "/images/hero/orange-slice.png",
        alt: "",
        desktopClass: "lg:w-28 xl:w-36 lg:-left-22 lg:bottom-8",
        mobileClass: "w-16 -left-3 bottom-6",
        depth: 1.6,
        floatDuration: 5.8,
        rotate: -22,
        layer: "front",
      },
      {
        id: "citrus-leaf-top",
        src: "/images/hero/citrus-leaf.png",
        alt: "",
        desktopClass: "lg:w-28 xl:w-32 lg:-left-18 lg:top-8",
        mobileClass: "w-16 -left-2 top-3",
        depth: 1.2,
        floatDuration: 7.0,
        rotate: -36,
        layer: "back",
      },
      {
        id: "citrus-leaf-low",
        src: "/images/hero/citrus-leaf.png",
        alt: "",
        desktopClass: "lg:w-24 xl:w-28 lg:-right-14 lg:bottom-12",
        depth: 1.3,
        floatDuration: 6.1,
        rotate: 54,
        layer: "front",
      },
    ],
  },
  {
    id: "beauty",
    indexLabel: "03",
    categoryLabel: "Ritual 03 · Satin Cushion",
    giantWord: "BEAUTY",
    headline: "Beauty in Every Detail.",
    description: "Elevate your everyday beauty rituals.",
    ctaLabel: "EXPLORE BEAUTY",
    ctaHref: "/beauty",
    productSlug: "velvet-ceramide-barrier-cream",
    productImage: "/images/hero/slide-beauty-jar-branded.png",
    productAlt:
      "LOWKEY frosted champagne luxury moisturizer jar surrounded by silk flower petals and whipped cream texture",
    theme: "dark",
    bgColor: "#3A0712",
    spotlightColor:
      "radial-gradient(circle at 50% 48%, rgba(246, 232, 204, 0.14) 0%, rgba(80, 12, 27, 0.28) 46%, rgba(36, 5, 12, 0.94) 90%)",
    wipeColor: "#500C1B",
    giantTextColor: "rgba(246, 232, 204, 0.105)",
    particleColor: "rgba(246, 232, 204, 0.4)",
    ingredients: [
      {
        id: "petal-ivory-tl",
        src: "/images/hero/flower-petal-ivory.png",
        alt: "",
        desktopClass: "lg:w-32 xl:w-40 lg:-left-24 lg:top-4",
        mobileClass: "w-16 -left-3 top-3",
        depth: 1.5,
        floatDuration: 6.5,
        rotate: -28,
        layer: "front",
      },
      {
        id: "petal-burgundy-tr",
        src: "/images/hero/flower-petal-burgundy.png",
        alt: "",
        desktopClass: "lg:w-32 xl:w-40 lg:-right-24 lg:top-6",
        mobileClass: "w-16 -right-3 top-4",
        depth: 1.3,
        floatDuration: 7.2,
        rotate: 22,
        layer: "back",
      },
      {
        id: "cream-swirl-bl",
        src: "/images/hero/cream-swirl.png",
        alt: "",
        desktopClass: "lg:w-28 xl:w-36 lg:-left-20 lg:bottom-4",
        mobileClass: "w-16 -left-2 bottom-4",
        depth: 1.2,
        floatDuration: 6.0,
        rotate: -10,
        layer: "front",
      },
      {
        id: "petal-ivory-br",
        src: "/images/hero/flower-petal-ivory.png",
        alt: "",
        desktopClass: "lg:w-28 xl:w-32 lg:-right-18 lg:bottom-6",
        depth: 1.6,
        floatDuration: 5.9,
        rotate: 44,
        layer: "front",
      },
    ],
  },
  {
    id: "wellness",
    indexLabel: "04",
    categoryLabel: "Ritual 04 · Inner Balance",
    giantWord: "WELLNESS",
    headline: "Feel Good. Live Beautifully.",
    description: "Discover thoughtfully curated wellness essentials.",
    ctaLabel: "EXPLORE WELLNESS",
    ctaHref: "/healthcare",
    productSlug: "nocturne-adaptogen-collagen-jar",
    productImage: "/images/hero/slide-wellness-jar-branded.png",
    productAlt:
      "LOWKEY Nocturne ceramic apothecary wellness jar surrounded by botanical leaves and pure droplets",
    theme: "light",
    bgColor: "#FAF7F1",
    spotlightColor:
      "radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.9) 0%, rgba(250, 247, 241, 0.6) 45%, rgba(232, 221, 206, 0.92) 90%)",
    wipeColor: "#E8DDCE",
    giantTextColor: "rgba(80, 12, 27, 0.08)",
    particleColor: "rgba(80, 12, 27, 0.25)",
    ingredients: [
      {
        id: "leaf-tl",
        src: "/images/hero/botanical-leaf.png",
        alt: "",
        desktopClass: "lg:w-32 xl:w-40 lg:-left-24 lg:top-6",
        mobileClass: "w-16 -left-3 top-4",
        depth: 1.3,
        floatDuration: 6.6,
        rotate: -32,
        layer: "back",
      },
      {
        id: "aloe-br",
        src: "/images/hero/aloe-leaf.png",
        alt: "",
        desktopClass: "lg:w-32 xl:w-40 lg:-right-24 lg:bottom-6",
        mobileClass: "w-16 -right-3 bottom-6",
        depth: 1.4,
        floatDuration: 7.0,
        rotate: 24,
        layer: "back",
      },
      {
        id: "drop-tr",
        src: "/images/hero/water-droplet.png",
        alt: "",
        desktopClass: "lg:w-14 xl:w-16 lg:-right-14 lg:top-10",
        mobileClass: "w-10 right-0 top-3",
        depth: 1.7,
        floatDuration: 5.0,
        rotate: 0,
        layer: "front",
      },
      {
        id: "leaf-bl",
        src: "/images/hero/citrus-leaf.png",
        alt: "",
        desktopClass: "lg:w-28 xl:w-32 lg:-left-18 lg:bottom-6",
        depth: 1.5,
        floatDuration: 6.1,
        rotate: 48,
        layer: "front",
      },
    ],
  },
];
