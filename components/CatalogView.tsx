"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, CategorySlug } from "@/data/categories";
import { PRODUCTS, getProductsByCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "top-rated";

interface CatalogViewProps {
  initialCategory?: CategorySlug | "all";
  allowedCategories?: CategorySlug[];
  lockToPillar?: "skincare" | "healthcare" | "beauty";
}

export function CatalogView({
  initialCategory = "all",
  allowedCategories,
  lockToPillar,
}: CatalogViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCat = searchParams.get("category") as CategorySlug | null;
  const urlSort = searchParams.get("sort") as SortOption | null;
  const urlQ = searchParams.get("q") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<
    CategorySlug | "all"
  >(urlCat || initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>(urlSort || "featured");
  const [searchQuery, setSearchQuery] = useState(urlQ);

  useEffect(() => {
    if (urlCat) setSelectedCategory(urlCat);
    else if (!lockToPillar) setSelectedCategory(initialCategory);
  }, [urlCat, initialCategory, lockToPillar]);

  useEffect(() => {
    if (urlSort) setSortBy(urlSort);
  }, [urlSort]);

  useEffect(() => {
    setSearchQuery(urlQ);
  }, [urlQ]);

  const filterChips = useMemo(() => {
    if (allowedCategories) {
      return CATEGORIES.filter((c) => allowedCategories.includes(c.slug));
    }
    return CATEGORIES;
  }, [allowedCategories]);

  const filteredProducts = useMemo(() => {
    let list = getProductsByCategory(selectedCategory);

    if (lockToPillar && selectedCategory === "all") {
      list = PRODUCTS.filter((p) => p.pillar === lockToPillar);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "top-rated":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "newest":
        sorted.sort(
          (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
        );
        break;
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
        );
    }
    return sorted;
  }, [selectedCategory, lockToPillar, searchQuery, sortBy]);

  const handleCategorySelect = (slug: CategorySlug | "all") => {
    setSelectedCategory(slug);
    if (!lockToPillar) {
      const params = new URLSearchParams(searchParams.toString());
      if (slug === "all") params.delete("category");
      else params.set("category", slug);
      router.replace(`/shop?${params.toString()}`, { scroll: false });
    }
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
    if (!lockToPillar) {
      router.replace("/shop", { scroll: false });
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-6 border-b border-beige pb-8">
        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter by product category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => handleCategorySelect("all")}
            aria-pressed={selectedCategory === "all"}
            className={`h-9 px-4 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
              selectedCategory === "all"
                ? "bg-burgundy text-champagne"
                : "border border-beige bg-ivory text-charcoal hover:border-burgundy hover:text-burgundy"
            }`}
          >
            All ({lockToPillar ? PRODUCTS.filter((p) => p.pillar === lockToPillar).length : PRODUCTS.length})
          </button>

          {filterChips.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategorySelect(cat.slug)}
                aria-pressed={active}
                className={`h-9 px-4 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-burgundy text-champagne"
                    : "border border-beige bg-ivory text-charcoal hover:border-burgundy hover:text-burgundy"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Search + Sort Row */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-charcoal/45"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <label htmlFor="catalog-filter-search" className="visually-hidden">
              Filter formulations by name or ingredient
            </label>
            <input
              id="catalog-filter-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by ingredient, benefit, or title..."
              className="h-11 w-full border border-beige bg-ivory pr-9 pl-10 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-burgundy focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear filter text"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-charcoal/50 hover:text-burgundy"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <span className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
              {filteredProducts.length} Result
              {filteredProducts.length === 1 ? "" : "s"}
            </span>

            <div className="flex items-center gap-2">
              <SlidersHorizontal
                className="h-4 w-4 text-burgundy"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <label htmlFor="catalog-sort" className="visually-hidden">
                Sort formulations
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 border border-beige bg-ivory px-3.5 text-xs font-medium uppercase tracking-[0.14em] text-charcoal focus:border-burgundy focus:outline-none"
              >
                <option value="featured">Sort: Atelier Featured</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="top-rated">Sort: Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center">
          <p className="font-serif text-3xl text-charcoal">
            No matching formulations found
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-charcoal/65">
            Adjust your category selection or clear your ingredient search to explore the complete LOWKEY maison archive.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-7 inline-flex h-11 items-center justify-center bg-burgundy px-7 text-xs font-medium uppercase tracking-[0.18em] text-champagne hover:bg-burgundy-dark"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
          {filteredProducts.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={i < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
