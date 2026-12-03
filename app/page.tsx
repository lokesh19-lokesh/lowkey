import React from "react";
import { LogoPreloader } from "@/components/home/LogoPreloader";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { BestsellersSection } from "@/components/home/BestsellersSection";
import { FeaturedSkincareSection } from "@/components/home/FeaturedSkincareSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { NewArrivalsSection } from "@/components/home/NewArrivalsSection";
import { RecentlyViewedSection } from "@/components/RecentlyViewedSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { NewsletterSection } from "@/components/NewsletterSection";

export default function HomePage() {
  return (
    <>
      <LogoPreloader />
      <HeroSection />
      <CategoryShowcase />
      <BestsellersSection />
      <FeaturedSkincareSection />
      <BrandStorySection />
      <WhyChooseSection />
      <NewArrivalsSection />
      <RecentlyViewedSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}
