import { CategorySlug } from "./categories";

export interface ProductVariant {
  id: string;
  label: string;
  detail: string;
  price: number;
  swatchColor?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  skinType: string;
  comment: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categories: CategorySlug[];
  pillar: "skincare" | "healthcare" | "beauty";
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "Bestseller" | "New Arrival" | "Clinical Reserve" | "Editorial Pick";
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  images: string[];
  variants: ProductVariant[];
  shortDescription: string;
  editorialNotes: string;
  keyActives: { name: string; concentration: string; benefit: string }[];
  ritualSteps: string[];
  clinicalMetrics: { stat: string; label: string }[];
  fullIngredients: string;
  reviews: ProductReview[];
}

export const PRODUCTS: Product[] = [
  {
    id: "lk-vitc-01",
    slug: "aurelia-vitamin-c-elixir",
    name: "Aurelia 15% Vitamin C Elixir",
    subtitle: "Stabilized L-Ascorbic + Ferulic Radiance Concentrate",
    category: "vitamin-c-serum",
    categories: ["vitamin-c-serum", "skincare"],
    pillar: "skincare",
    price: 128,
    compareAtPrice: 145,
    rating: 4.9,
    reviewCount: 248,
    badge: "Bestseller",
    isBestseller: true,
    isFeatured: true,
    images: [
      "/images/product-vitamin-c.jpg",
      "/images/collection-skincare.jpg",
      "/images/cat-healthcare.jpg",
    ],
    variants: [
      { id: "30ml", label: "30 ml / 1.0 fl oz", detail: "UV Burgundy Dropper", price: 128 },
      { id: "50ml", label: "50 ml / 1.7 fl oz", detail: "Atelier Reserve", price: 178 },
      { id: "15ml", label: "15 ml / 0.5 fl oz", detail: "Travel Vial", price: 72 },
    ],
    shortDescription:
      "A weightless, oxidation-resistant brightening serum calibrated with 15% pure L-ascorbic acid, ferulic ester, and alpine rose stem cells.",
    editorialNotes:
      "Bottled in light-filtering deep burgundy apothecary glass to preserve peak antioxidant potency from first drop to last.",
    keyActives: [
      {
        name: "15% Pure L-Ascorbic Acid",
        concentration: "pH 3.2",
        benefit: "Visibly fades hyperpigmentation and stimulates pro-collagen synthesis.",
      },
      {
        name: "Botanical Ferulic Complex",
        concentration: "1.0%",
        benefit: "Doubles photoprotection and prevents oxidation inside the flacon.",
      },
      {
        name: "Alpine Rose Bio-Peptide",
        concentration: "2.5%",
        benefit: "Soothes micro-inflammation for sensitive, reactive complexions.",
      },
    ],
    ritualSteps: [
      "Cleanse with Silk Amino Gel Wash and pat skin lightly damp.",
      "Warm 4–5 drops between fingertips and press gently across face, neck, and décolletage.",
      "Follow with Velvet Ceramide Barrier Cream and Mineral Veil SPF 50+.",
    ],
    clinicalMetrics: [
      { stat: "96%", label: "Reported visibly brighter tone within 14 days" },
      { stat: "+41%", label: "Measured boost in dermal radiance index" },
      { stat: "0%", label: "Synthetic fragrance, silicones, or essential oils" },
    ],
    fullIngredients:
      "Aqua (Thermal Spring Water), Ascorbic Acid (15%), Propanediol, Glycerin, Ferulic Acid, Rhododendron Ferrugineum Extract, Sodium Hyaluronate, Tocopherol, Panthenol, Xanthan Gum.",
    reviews: [
      {
        id: "r1",
        author: "Camille Laurent",
        location: "Paris",
        rating: 5,
        date: "November 2026",
        skinType: "Combination / Sensitive",
        comment:
          "Every Vitamin C serum I tried previously caused redness. Aurelia absorbs like silk and gave my cheekbones an unmistakable lit-from-within clarity in two weeks.",
      },
      {
        id: "r2",
        author: "Dr. Ananya Rao",
        location: "Bengaluru",
        rating: 5,
        date: "October 2026",
        skinType: "Dry / Post-Procedure",
        comment:
          "Impeccable pH stability and zero tacky residue under sunscreen. The burgundy glass dropper keeps the serum crystal-amber even months after opening.",
      },
    ],
  },
  {
    id: "lk-moist-02",
    slug: "velvet-ceramide-barrier-cream",
    name: "Velvet Ceramide Barrier Cream",
    subtitle: "Biomimetic 5-Ceramide & Squalane Whipped Emulsion",
    category: "moisturizers",
    categories: ["moisturizers", "skincare"],
    pillar: "skincare",
    price: 112,
    rating: 4.9,
    reviewCount: 194,
    badge: "Bestseller",
    isBestseller: true,
    isFeatured: true,
    images: [
      "/images/product-moisturizer.jpg",
      "/images/collection-skincare.jpg",
      "/images/brand-story-atelier.jpg",
    ],
    variants: [
      { id: "50ml", label: "50 ml / 1.7 fl oz", detail: "Frosted Champagne Jar", price: 112 },
      { id: "refill", label: "50 ml Refill Pod", detail: "Recyclable Inner Vessel", price: 92 },
      { id: "100ml", label: "100 ml / 3.4 fl oz", detail: "Maison Size", price: 185 },
    ],
    shortDescription:
      "A cloud-rich barrier repair moisturizer engineered with a 3:1:1 skin-identical ceramide, cholesterol, and fatty-acid matrix.",
    editorialNotes:
      "Melts instantly on contact without heaviness, cocooning stressed skin in 72-hour cellular hydration.",
    keyActives: [
      {
        name: "Biomimetic Ceramide NP/AP/EOP",
        concentration: "4.0%",
        benefit: "Rebuilds compromised stratum corneum mortar to lock in moisture.",
      },
      {
        name: "Olive-Derived Squalane",
        concentration: "8.0%",
        benefit: "Restores supple cushion without clogging pores.",
      },
      {
        name: "Centella Asiatica Triterpenes",
        concentration: "1.5%",
        benefit: "Calms visible erythema and post-retinoid flaking overnight.",
      },
    ],
    ritualSteps: [
      "Scoop a pearl-sized amount using the brushed champagne spatula.",
      "Press gently upward across cheeks, forehead, and jawline morning and evening.",
    ],
    clinicalMetrics: [
      { stat: "72h", label: "Continuous transepidermal hydration lock" },
      { stat: "94%", label: "Reduction in visible dryness after 7 nights" },
      { stat: "100%", label: "Non-comedogenic & dermatologist tested" },
    ],
    fullIngredients:
      "Aqua, Squalane, Caprylic/Capric Triglyceride, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Madecassoside, Butyrospermum Parkii Butter, Sodium PCA.",
    reviews: [
      {
        id: "r3",
        author: "Elena Rostova",
        location: "Zurich",
        rating: 5,
        date: "November 2026",
        skinType: "Dry / Dehydrated",
        comment:
          "The texture feels like cashmere. Saved my skin barrier during alpine winter travel.",
      },
    ],
  },
  {
    id: "lk-spf-03",
    slug: "lumiere-mineral-veil-spf50",
    name: "Lumière Mineral Veil SPF 50+",
    subtitle: "Invisible Zinc + Ectoin Broad-Spectrum Daily Fluid",
    category: "sunscreen",
    categories: ["sunscreen", "skincare"],
    pillar: "skincare",
    price: 78,
    rating: 4.8,
    reviewCount: 162,
    badge: "Bestseller",
    isBestseller: true,
    isFeatured: true,
    images: [
      "/images/product-sunscreen.jpg",
      "/images/collection-skincare.jpg",
      "/images/product-face-wash.jpg",
    ],
    variants: [
      { id: "50ml", label: "50 ml / 1.7 fl oz", detail: "Untinted Sheer Ivory", price: 78 },
      { id: "warm-veil", label: "50 ml Warm Veil", detail: "Sheer Golden Undertone", price: 82 },
    ],
    shortDescription:
      "An ultra-sheer non-nano mineral fluid that leaves zero white cast while defending against UVA/UVB, blue light, and urban particulates.",
    editorialNotes:
      "Leaves a satin, primer-like velvet finish that elevates bare skin or anchors complexion makeup effortlessly.",
    keyActives: [
      {
        name: "Non-Nano Zinc Oxide",
        concentration: "21.0%",
        benefit: "Broad-spectrum physical UVA/UVB shield gentle enough for rosacea-prone skin.",
      },
      {
        name: "Extremolyte Ectoin",
        concentration: "2.0%",
        benefit: "Protects cellular membranes against thermal and blue-light stress.",
      },
      {
        name: "Niacinamide USP",
        concentration: "3.0%",
        benefit: "Refines pore appearance and balances midday sebum.",
      },
    ],
    ritualSteps: [
      "Shake flacon briskly for three seconds prior to dispensing.",
      "Apply two finger-lengths as the final step of your morning skincare ritual.",
    ],
    clinicalMetrics: [
      { stat: "PA++++", label: "Highest UVA-PF clinical protection grade" },
      { stat: "0", label: "White cast across Fitzpatrick I–VI skin tones" },
      { stat: "80 min", label: "Sweat and humidity resilience" },
    ],
    fullIngredients:
      "Zinc Oxide (21%), Caprylyl Methicone, Ectoin, Niacinamide, Camellia Sinensis Leaf Extract, Bisabolol, Tocopheryl Acetate.",
    reviews: [
      {
        id: "r4",
        author: "Maya Krishnan",
        location: "Mumbai",
        rating: 5,
        date: "November 2026",
        skinType: "Deep Olive / Normal",
        comment:
          "Finally a mineral SPF with zero grey cast on rich skin tones. Sinks in within seconds.",
      },
    ],
  },
  {
    id: "lk-fw-04",
    slug: "silk-amino-purifying-wash",
    name: "Silk Amino Purifying Gel Wash",
    subtitle: "pH 5.2 White Tea & Oat Lipid Microbiome Cleanser",
    category: "face-wash",
    categories: ["face-wash", "skincare"],
    pillar: "skincare",
    price: 64,
    rating: 4.9,
    reviewCount: 138,
    badge: "New Arrival",
    isNewArrival: true,
    isFeatured: true,
    images: [
      "/images/product-face-wash.jpg",
      "/images/product-sunscreen.jpg",
      "/images/collection-skincare.jpg",
    ],
    variants: [
      { id: "150ml", label: "150 ml / 5.0 fl oz", detail: "Frosted Glass Pump", price: 64 },
      { id: "300ml", label: "300 ml / 10.1 fl oz", detail: "Vanity Edition", price: 108 },
    ],
    shortDescription:
      "A cushiony, sulfate-free gel emulsion that lifts mineral SPF, sebum, and city dust while respecting acid-mantle flora.",
    editorialNotes:
      "Rinses clean in cool or tepid water, leaving skin supple, calm, and perfectly primed for active serums.",
    keyActives: [
      {
        name: "Silk Amino Acids",
        concentration: "5.0%",
        benefit: "Binds moisture into the upper epidermis during cleansing.",
      },
      {
        name: "Fermented White Tea",
        concentration: "3.0%",
        benefit: "Polyphenol defense against oxidative environmental buildup.",
      },
    ],
    ritualSteps: [
      "Emulsify two pumps with lukewarm water between damp palms.",
      "Massage in unhurried upward circles for 45 seconds before rinsing.",
    ],
    clinicalMetrics: [
      { stat: "pH 5.2", label: "Physiological acid-mantle equilibrium" },
      { stat: "98%", label: "Said skin never felt tight post-rinse" },
    ],
    fullIngredients:
      "Aqua, Sodium Cocoyl Glycinate, Coco-Glucoside, Silk Amino Acids, Camellia Sinensis Leaf Ferment, Avena Sativa Kernel Flour, Panthenol.",
    reviews: [],
  },
  {
    id: "lk-health-05",
    slug: "cellular-omega-nad-complex",
    name: "Cellular Omega & NAD+ Reserve",
    subtitle: "Clinical Longevity Softgels + Polyphenol Drops",
    category: "healthcare",
    categories: ["healthcare", "wellness"],
    pillar: "healthcare",
    price: 148,
    rating: 4.9,
    reviewCount: 116,
    badge: "Clinical Reserve",
    isBestseller: true,
    images: [
      "/images/cat-healthcare.jpg",
      "/images/product-wellness.jpg",
      "/images/hero-editorial.jpg",
    ],
    variants: [
      { id: "30day", label: "30-Day Apothecary Set", detail: "60 Softgels + 30ml Drops", price: 148 },
      { id: "90day", label: "90-Day Quarterly Reserve", detail: "3-Month Clinical Supply", price: 396 },
    ],
    shortDescription:
      "A dual-phase clinical healthcare protocol pairing cold-extracted vegan algae EPA/DHA softgels with bio-available resveratrol and NAD+ precursors.",
    editorialNotes:
      "Formulated alongside preventive longevity physicians to fortify mitochondrial vitality, vascular clarity, and dermal elasticity from within.",
    keyActives: [
      {
        name: "Nicotinamide Riboside",
        concentration: "300 mg",
        benefit: "Supports cellular NAD+ coenzyme restoration and energy metabolism.",
      },
      {
        name: "Schizochytrium Omega-3",
        concentration: "950 mg",
        benefit: "Mercury-free marine algae lipids for cognitive and barrier resilience.",
      },
      {
        name: "Trans-Resveratrol",
        concentration: "150 mg",
        benefit: "Activates sirtuin longevity pathways.",
      },
    ],
    ritualSteps: [
      "Take two golden softgels with your morning meal.",
      "Dispense 1 ml of polyphenol elixir into water or directly sublingually.",
    ],
    clinicalMetrics: [
      { stat: "99.4%", label: "Third-party purity & heavy-metal clearance" },
      { stat: "3.2x", label: "Higher bioavailability via liposomal encapsulation" },
    ],
    fullIngredients:
      "Microalgae Oil (EPA/DHA), Nicotinamide Riboside Chloride, Trans-Resveratrol, Astaxanthin, Extra Virgin Olive Polyphenols, Tapioca Softgel.",
    reviews: [
      {
        id: "r5",
        author: "Julian Vance",
        location: "London",
        rating: 5,
        date: "November 2026",
        skinType: "Daily Longevity Ritual",
        comment:
          "Zero fishy aftertaste, clean third-party lab transparency, and noticeable afternoon mental clarity.",
      },
    ],
  },
  {
    id: "lk-well-06",
    slug: "nocturne-adaptogen-collagen-jar",
    name: "Nocturne Adaptogen & Collagen Jar",
    subtitle: "Ashwagandha KSM-66, L-Glycine & Bio-Marine Peptides",
    category: "wellness",
    categories: ["wellness", "healthcare"],
    pillar: "healthcare",
    price: 118,
    rating: 4.8,
    reviewCount: 89,
    badge: "New Arrival",
    isNewArrival: true,
    images: [
      "/images/product-wellness.jpg",
      "/images/brand-story-atelier.jpg",
      "/images/cat-healthcare.jpg",
    ],
    variants: [
      { id: "60caps", label: "60 Porcelain Capsules", detail: "Burgundy Ceramic Vessel", price: 118 },
      { id: "refill", label: "60-Cap Linen Refill", detail: "Compostable Refill Pouch", price: 96 },
    ],
    shortDescription:
      "An evening restorative supplement housed in a keepsake matte burgundy ceramic apothecary vessel to quiet cortisol and nourish overnight dermal repair.",
    editorialNotes:
      "Designed for modern high-output schedules—calming the nervous system before sleep while supplying Type I & III collagen tripeptides.",
    keyActives: [
      {
        name: "Hydrolyzed Marine Tripeptides",
        concentration: "2,000 mg",
        benefit: "Supports overnight dermal density and joint comfort.",
      },
      {
        name: "Magnesium Bisglycinate",
        concentration: "250 mg",
        benefit: "Promotes deep restorative slow-wave sleep without grogginess.",
      },
    ],
    ritualSteps: [
      "Take two capsules with warm herbal infusion 45 minutes before sleep.",
    ],
    clinicalMetrics: [
      { stat: "89%", label: "Reported deeper morning rest within 10 nights" },
      { stat: "100%", label: "Fillers, titanium dioxide, and binders free" },
    ],
    fullIngredients:
      "Marine Collagen Tripeptides, Magnesium Bisglycinate Chelate, Withania Somnifera Root Extract (KSM-66), L-Theanine, Tart Cherry Extract.",
    reviews: [],
  },
  {
    id: "lk-beauty-07",
    slug: "soie-serum-skin-veil",
    name: "Soie Luminous Serum Skin Veil",
    subtitle: "Niacinamide + Rosehip Peptide Breathable Complexion Tint",
    category: "beauty",
    categories: ["beauty", "skincare"],
    pillar: "beauty",
    price: 86,
    rating: 4.9,
    reviewCount: 174,
    badge: "Editorial Pick",
    isBestseller: true,
    images: [
      "/images/product-beauty-serum.jpg",
      "/images/cat-beauty.jpg",
      "/images/product-vitamin-c.jpg",
    ],
    variants: [
      { id: "porcelain-01", label: "01 Ivory Alabaster", detail: "Cool-Neutral", price: 86, swatchColor: "#F2E2D2" },
      { id: "champagne-02", label: "02 Champagne Silk", detail: "Warm-Neutral", price: 86, swatchColor: "#E5C9A8" },
      { id: "amber-03", label: "03 Honey Travertine", detail: "Golden Olive", price: 86, swatchColor: "#C89B71" },
      { id: "espresso-04", label: "04 Deep Umber", detail: "Rich Neutral", price: 86, swatchColor: "#754834" },
    ],
    shortDescription:
      "78% active skincare essence infused with mineral-coated silk pigments that blur pores and impart an effortless editorial sheen.",
    editorialNotes:
      "Never masks skin texture—instead harmonizes tone while hydrating like a serum throughout a 14-hour day.",
    keyActives: [
      {
        name: "Biotech Hyaluronic Crosspolymer",
        concentration: "2.0%",
        benefit: "Plumps fine dehydration lines so pigment never settles.",
      },
      {
        name: "Cold-Pressed Rosehip",
        concentration: "4.0%",
        benefit: "Provides natural trans-retinoic nourishment.",
      },
    ],
    ritualSteps: [
      "Press 2–3 drops across the center of the face and sweep outward with fingers or brush.",
    ],
    clinicalMetrics: [
      { stat: "14h", label: "Crease-resistant luminous wear" },
      { stat: "78%", label: "Active treatment serum base" },
    ],
    fullIngredients:
      "Aqua, Rosa Canina Seed Oil, Niacinamide, Squalane, Silica, Mica, Iron Oxides, Sodium Hyaluronate Crosspolymer.",
    reviews: [
      {
        id: "r6",
        author: "Sora Takahashi",
        location: "Tokyo",
        rating: 5,
        date: "November 2026",
        skinType: "Combination",
        comment:
          "Shade 02 melts like second skin. People ask about my skincare routine rather than my foundation.",
      },
    ],
  },
  {
    id: "lk-beauty-08",
    slug: "velours-burgundy-lip-elixir",
    name: "Velours Peptide Lip & Cheek Elixir",
    subtitle: "Plumping Tripeptide + Camellia Gloss Stain",
    category: "beauty",
    categories: ["beauty"],
    pillar: "beauty",
    price: 54,
    rating: 4.8,
    reviewCount: 142,
    badge: "New Arrival",
    isNewArrival: true,
    images: [
      "/images/cat-beauty.jpg",
      "/images/product-beauty-serum.jpg",
      "/images/product-hair-care.jpg",
    ],
    variants: [
      { id: "bordeaux", label: "01 Maison Burgundy", detail: "Sheer Bitten Wine", price: 54, swatchColor: "#500C1B" },
      { id: "champagne-rose", label: "02 Champagne Rose", detail: "Luminous Nude", price: 54, swatchColor: "#C9928E" },
      { id: "fig-velvet", label: "03 Spiced Fig", detail: "Warm Rosewood", price: 54, swatchColor: "#8A4348" },
    ],
    shortDescription:
      "A cushioned botanical lip and cheek treatment that washes skin in sheer buildable burgundy elegance while smoothing vertical lip lines.",
    editorialNotes:
      "Infused with fermented camellia oil and tripeptide-1 for a non-sticky glass-velvet finish.",
    keyActives: [
      {
        name: "Palmitoyl Tripeptide-1",
        concentration: "1.5%",
        benefit: "Visibly firms and cushions lip contour over 28 days.",
      },
      {
        name: "Jeju Camellia Oil",
        concentration: "12.0%",
        benefit: "Seals moisture without waxiness.",
      },
    ],
    ritualSteps: [
      "Glide directly over bare lips or tap a pinpoint amount onto apples of cheeks.",
    ],
    clinicalMetrics: [
      { stat: "+34%", label: "Immediate lip moisture amplification" },
      { stat: "100%", label: "Plant-derived pigments & waxes" },
    ],
    fullIngredients:
      "Ricinus Communis Seed Oil, Camellia Japonica Seed Oil, Palmitoyl Tripeptide-1, Euphorbia Cerifera Wax, Tocopherol, Carmine-Free Botanical Pigments.",
    reviews: [],
  },
  {
    id: "lk-hair-09",
    slug: "botanical-scalp-strand-elixir",
    name: "Follicle & Strand Botanical Elixir",
    subtitle: "Rosemary Peptide, Redensyl & Camellia Mirror Oil",
    category: "hair-care",
    categories: ["hair-care", "beauty"],
    pillar: "beauty",
    price: 94,
    rating: 4.9,
    reviewCount: 109,
    badge: "New Arrival",
    isNewArrival: true,
    images: [
      "/images/product-hair-care.jpg",
      "/images/product-wellness.jpg",
      "/images/brand-story-atelier.jpg",
    ],
    variants: [
      { id: "50ml", label: "50 ml / 1.7 fl oz", detail: "Burgundy Glass Pipette", price: 94 },
      { id: "100ml", label: "100 ml / 3.4 fl oz", detail: "Atelier Size", price: 158 },
    ],
    shortDescription:
      "A dual-action pre-wash scalp tonic and featherlight mid-length shine serum fortified with 3% Redensyl, rosemary CO2, and Abyssinian lipid.",
    editorialNotes:
      "Awakens dormant scalp circulation while sealing split cuticles with zero silicone weight.",
    keyActives: [
      {
        name: "Redensyl + Rosemary CO2",
        concentration: "3.0%",
        benefit: "Encourages thicker-looking hair density at the root.",
      },
      {
        name: "Abyssinian Phytosterols",
        concentration: "15.0%",
        benefit: "Imparts liquid-silk gloss and 230°C thermal protection.",
      },
    ],
    ritualSteps: [
      "Massage 6 drops into dry scalp 30 minutes before cleansing, or smooth 2 drops through damp ends.",
    ],
    clinicalMetrics: [
      { stat: "91%", label: "Observed reduced breakage in 4 weeks" },
      { stat: "0%", label: "Heavy mineral oil or dimethicone" },
    ],
    fullIngredients:
      "Crambe Abyssinica Seed Oil, Camellia Oleifera Seed Oil, Rosmarinus Officinalis Leaf Extract, Larix Europaea Wood Extract, Zinc Chloride, Tocopherol.",
    reviews: [],
  },
  {
    id: "lk-health-10",
    slug: "electrolyte-trace-mineral-drops",
    name: "Ionic Trace Mineral & Cellular Drops",
    subtitle: "72 Bio-Available Sea Minerals + Fulvic Electrolytes",
    category: "healthcare",
    categories: ["healthcare", "wellness"],
    pillar: "healthcare",
    price: 68,
    rating: 4.8,
    reviewCount: 77,
    images: [
      "/images/cat-healthcare.jpg",
      "/images/product-vitamin-c.jpg",
    ],
    variants: [
      { id: "50ml", label: "50 ml / 60 Servings", detail: "Amber Glass Dropper", price: 68 },
    ],
    shortDescription:
      "Concentrated ionic trace minerals and fulvic electrolytes formulated for optimal cellular hydration, electrolyte balance, and metabolic clarity.",
    editorialNotes:
      "Purified through solar evaporation and third-party verified for clinical purity.",
    keyActives: [
      {
        name: "Ionic Magnesium & Zinc",
        concentration: "120 mg / serving",
        benefit: "Restores neuromuscular recovery and enzymatic balance.",
      },
    ],
    ritualSteps: [
      "Add 15 drops to 500 ml chilled filtered water each morning or post-travel.",
    ],
    clinicalMetrics: [
      { stat: "72", label: "Naturally occurring ionic trace elements" },
    ],
    fullIngredients:
      "Concentrated Inland Sea Trace Minerals, Purified Fulvic Acid Complex, Magnesium Chloride, Potassium Citrate.",
    reviews: [],
  },
  {
    id: "lk-skincare-11",
    slug: "complete-atelier-barrier-ritual",
    name: "The Complete Atelier Ritual Trio",
    subtitle: "Gel Wash + Aurelia Vitamin C + Velvet Ceramide Cream",
    category: "skincare",
    categories: ["skincare", "face-wash", "vitamin-c-serum", "moisturizers"],
    pillar: "skincare",
    price: 275,
    compareAtPrice: 304,
    rating: 5.0,
    reviewCount: 95,
    badge: "Editorial Pick",
    isFeatured: true,
    images: [
      "/images/collection-skincare.jpg",
      "/images/product-vitamin-c.jpg",
      "/images/product-moisturizer.jpg",
    ],
    variants: [
      { id: "full-trio", label: "Full-Size Trio", detail: "Presented in Ivory Keepsake Box", price: 275 },
    ],
    shortDescription:
      "Our foundational three-step clinical skincare architecture designed to cleanse, brighten, and fortify skin barrier resilience.",
    editorialNotes:
      "Packaged in a numbered champagne-ribboned keepsake coffret—our signature introduction to the LOWKEY maison.",
    keyActives: [
      {
        name: "Synergistic Tri-Phase Protocol",
        concentration: "pH Calibrated",
        benefit: "Maximizes L-ascorbic penetration and ceramide barrier sealing.",
      },
    ],
    ritualSteps: [
      "Step 1: Purify with Silk Amino Gel Wash.",
      "Step 2: Illuminate with Aurelia 15% Vitamin C Elixir.",
      "Step 3: Seal with Velvet Ceramide Barrier Cream.",
    ],
    clinicalMetrics: [
      { stat: "98%", label: "Overall complexion luminosity improvement" },
    ],
    fullIngredients:
      "Includes full-size formulations of Silk Amino Purifying Gel Wash (150ml), Aurelia 15% Vitamin C Elixir (30ml), and Velvet Ceramide Barrier Cream (50ml).",
    reviews: [],
  },
  {
    id: "lk-hair-12",
    slug: "silk-keratin-scalp-cleanser",
    name: "botanical-scalp-micro-exfoliating-wash",
    subtitle: "PHA + Bamboo Charcoal Gentle Scalp Purifier",
    category: "hair-care",
    categories: ["hair-care", "beauty"],
    pillar: "beauty",
    price: 62,
    rating: 4.7,
    reviewCount: 64,
    images: [
      "/images/product-face-wash.jpg",
      "/images/product-hair-care.jpg",
    ],
    variants: [
      { id: "200ml", label: "200 ml / 6.7 fl oz", detail: "Frosted Matte Pump", price: 62 },
    ],
    shortDescription:
      "A gentle gluconolactone PHA scalp cleanser that dissolves buildup while leaving hair airy, lifted, and supple.",
    editorialNotes:
      "Delivers spa-level scalp detoxification without harsh sulfates or menthol irritation.",
    keyActives: [
      {
        name: "Gluconolactone PHA",
        concentration: "2.0%",
        benefit: "Chelate minerals and lift dry scalp flakes smoothly.",
      },
    ],
    ritualSteps: [
      "Apply directly along part lines on wet hair, massage gently, and rinse thoroughly.",
    ],
    clinicalMetrics: [
      { stat: "48h", label: "Root volume & scalp freshness" },
    ],
    fullIngredients:
      "Aqua, Lauryl Glucoside, Gluconolactone, Hydrolyzed Silk, Panthenol, Rosmarinus Officinalis Water.",
    reviews: [],
  },
];

// Clean display name fix for lk-hair-12
PRODUCTS[11].name = "Botanical Scalp Purifying Wash";

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: CategorySlug | "all"): Product[] {
  if (category === "all") return PRODUCTS;
  return PRODUCTS.filter(
    (p) => p.category === category || p.categories.includes(category)
  );
}
