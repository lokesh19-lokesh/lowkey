export type CategorySlug =
  | "healthcare"
  | "skincare"
  | "beauty"
  | "face-wash"
  | "vitamin-c-serum"
  | "moisturizers"
  | "sunscreen"
  | "hair-care"
  | "wellness";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  pillar: "skincare" | "healthcare" | "beauty";
  tagline: string;
  description: string;
  image: string;
  href: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "skincare",
    name: "Skincare",
    pillar: "skincare",
    tagline: "Cellular Barrier Architecture",
    description:
      "Bio-available serums, ceramide creams, and botanical cleansers engineered for luminous skin longevity.",
    image: "/images/collection-skincare.jpg",
    href: "/skincare",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    pillar: "healthcare",
    tagline: "Clinical Daily Precision",
    description:
      "Physician-formulated nutraceuticals and targeted cellular support crafted to hospital-grade purity standards.",
    image: "/images/cat-healthcare.jpg",
    href: "/healthcare",
  },
  {
    slug: "beauty",
    name: "Beauty",
    pillar: "beauty",
    tagline: "Quiet Luxury Colour",
    description:
      "Breathable skin tints, peptide lip elixirs, and luminous finishing veils that treat skin as they adorn.",
    image: "/images/cat-beauty.jpg",
    href: "/beauty",
  },
  {
    slug: "face-wash",
    name: "Face Wash",
    pillar: "skincare",
    tagline: "Microbiome-Safe Purifiers",
    description:
      "pH-balanced amino acid and white tea gel cleansers that dissolve impurities without stripping lipid barriers.",
    image: "/images/product-face-wash.jpg",
    href: "/shop?category=face-wash",
  },
  {
    slug: "vitamin-c-serum",
    name: "Vitamin C Serum",
    pillar: "skincare",
    tagline: "Stabilized Radiance Drops",
    description:
      "Encapsulated 15% L-ascorbic acid paired with ferulic botanicals in UV-shielded burgundy glass.",
    image: "/images/product-vitamin-c.jpg",
    href: "/shop?category=vitamin-c-serum",
  },
  {
    slug: "moisturizers",
    name: "Moisturizers",
    pillar: "skincare",
    tagline: "Deep Lipid Replenishment",
    description:
      "Whipped silk-ceramide and squalane emulsions that restore bounce and calm reactive skin.",
    image: "/images/product-moisturizer.jpg",
    href: "/shop?category=moisturizers",
  },
  {
    slug: "sunscreen",
    name: "Sunscreen",
    pillar: "skincare",
    tagline: "Weightless Mineral Veil",
    description:
      "Zero-cast broad-spectrum SPF 50+ fluid fortified with ectoin and niacinamide for daily urban defence.",
    image: "/images/product-sunscreen.jpg",
    href: "/shop?category=sunscreen",
  },
  {
    slug: "hair-care",
    name: "Hair Care",
    pillar: "beauty",
    tagline: "Follicle & Strand Elixirs",
    description:
      "Cold-pressed camellia, rosemary peptide, and silk amino formulations for scalp vitality and mirror shine.",
    image: "/images/product-hair-care.jpg",
    href: "/shop?category=hair-care",
  },
  {
    slug: "wellness",
    name: "Wellness",
    pillar: "healthcare",
    tagline: "Inner-to-Outer Rituals",
    description:
      "Adaptogenic complexes, marine collagen peptides, and evening magnesium elixirs for restorative balance.",
    image: "/images/product-wellness.jpg",
    href: "/shop?category=wellness",
  },
];
