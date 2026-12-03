"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES, HeroSlide } from "./heroSlides";

const AUTOPLAY_INTERVAL_MS = 6200;

const GOLDEN_PARTICLES = [
  { id: "p1", top: "18%", left: "26%", size: 5, delay: 0.1 },
  { id: "p2", top: "28%", left: "72%", size: 4, delay: 0.7 },
  { id: "p3", top: "62%", left: "22%", size: 6, delay: 1.3 },
  { id: "p4", top: "70%", left: "78%", size: 4, delay: 0.4 },
  { id: "p5", top: "40%", left: "84%", size: 3, delay: 1.8 },
  { id: "p6", top: "24%", left: "16%", size: 3, delay: 1.1 },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const slide: HeroSlide = HERO_SLIDES[activeIndex];
  const isDark = slide.theme === "dark";

  // Subtle pointer parallax (desktop pointer devices only, zero effect under reduced motion)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const productOffsetX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const productOffsetY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const wordOffsetX = useTransform(smoothX, [-1, 1], [16, -16]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const goToSlide = useCallback(
    (nextIndex: number, dir?: 1 | -1, announce = true) => {
      const normalized =
        (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (normalized === activeIndex) return;
      const resolvedDir: 1 | -1 =
        dir ?? (normalized > activeIndex ? 1 : -1);
      setDirection(resolvedDir);
      setActiveIndex(normalized);
      if (announce) {
        const target = HERO_SLIDES[normalized];
        setLiveAnnouncement(
          `Slide ${normalized + 1} of ${HERO_SLIDES.length}: ${target.giantWord} — ${target.headline}`
        );
      }
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, 1, true);
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, -1, true);
  }, [activeIndex, goToSlide]);

  // Autoplay loop
  useEffect(() => {
    if (prefersReduced || isPaused || isHovering) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [prefersReduced, isPaused, isHovering]);

  // Touch swipe handlers (allow vertical scroll, swipe horizontal on >= 44px drag)
  const onTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchStartY.current = e.touches[0]?.clientY ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
    const dx = endX - touchStartX.current;
    const dy = endY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="LOWKEY Signature Collections Showcase"
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={handlePointerLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") handleNext();
        else if (e.key === "ArrowLeft") handlePrev();
      }}
      style={{ backgroundColor: slide.bgColor }}
      className={`relative isolate w-full overflow-x-clip overflow-y-hidden transition-colors duration-700 ${
        isDark ? "dark-surface text-champagne" : "text-charcoal"
      }`}
    >
      {/* Screen reader live status region */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {liveAnnouncement}
      </p>

      {/* Studio Radial Spotlight Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{ background: slide.spotlightColor }}
      />

      {/* Horizontal Panel Wipe Layer on Slide Change */}
      <AnimatePresence initial={false} custom={direction}>
        {!prefersReduced && (
          <motion.div
            key={`wipe-${slide.id}`}
            aria-hidden="true"
            custom={direction}
            initial={{
              x: direction > 0 ? "100%" : "-100%",
              opacity: 0.45,
            }}
            animate={{ x: "0%", opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: slide.wipeColor }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}
      </AnimatePresence>

      {/* Subtle Floating Luminous Particles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
      >
        {GOLDEN_PARTICLES.map((pt) => (
          <motion.span
            key={`${slide.id}-${pt.id}`}
            style={{
              top: pt.top,
              left: pt.left,
              width: pt.size,
              height: pt.size,
              backgroundColor: slide.particleColor,
            }}
            animate={
              prefersReduced
                ? undefined
                : {
                    y: [-8, 8, -8],
                    opacity: [0.25, 0.75, 0.25],
                  }
            }
            transition={{
              duration: 5 + pt.delay * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: pt.delay,
            }}
            className="absolute rounded-full blur-[0.5px]"
          />
        ))}
      </div>

      {/* Main Responsive Stage Container */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-112px)] max-h-[920px] max-w-[1440px] flex-col justify-between px-4 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-8 sm:pb-8 lg:px-14 lg:py-10">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className={`font-serif text-lg ${
                isDark ? "text-champagne" : "text-burgundy"
              }`}
            >
              {slide.indexLabel}
            </span>
            <span
              aria-hidden="true"
              className={`h-[1px] w-8 ${
                isDark ? "bg-champagne/35" : "bg-burgundy/30"
              }`}
            />
            <span
              className={`text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.24em] ${
                isDark ? "text-champagne/80" : "text-burgundy/85"
              }`}
            >
              {slide.categoryLabel}
            </span>
          </div>

          <span
            className={`hidden sm:inline-block text-[10px] font-medium uppercase tracking-[0.24em] ${
              isDark ? "text-champagne/60" : "text-charcoal/55"
            }`}
          >
            Maison LOWKEY · Edition 2026
          </span>
        </div>

        {/* Center Visual Stage + Oversized Background Typography + Asymmetric Editorial Copy */}
        <div className="relative my-auto flex flex-1 flex-col justify-between gap-4 py-2 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-0">
          {/* Oversized Giant Serif Typography Behind Central Product */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[24%] -translate-y-1/2 select-none overflow-hidden text-center lg:top-1/2"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`word-${slide.id}`}
                style={{
                  x: prefersReduced ? 0 : wordOffsetX,
                  color: slide.giantTextColor,
                }}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, x: direction * 60 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, x: direction * -60 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif font-semibold uppercase tracking-[0.06em] whitespace-nowrap leading-none text-[clamp(3.1rem,15.5vw,5.4rem)] sm:text-[clamp(4.8rem,13.5vw,8.5rem)] lg:text-[clamp(7rem,12.5vw,12.6rem)]"
              >
                {slide.giantWord}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Central Product Stage (occupies ~46-54% height on mobile, dead-center focal hero on desktop) */}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${activeIndex + 1} of ${HERO_SLIDES.length}: ${slide.headline}`}
            className="relative z-10 flex h-[47svh] min-h-[290px] max-h-[450px] w-full items-center justify-center sm:h-[48svh] sm:max-h-[480px] lg:order-2 lg:col-span-6 lg:h-[60svh] lg:min-h-[430px] lg:max-h-[590px]"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`stage-${slide.id}`}
                custom={direction}
                initial={
                  prefersReduced
                    ? false
                    : {
                        opacity: 0,
                        x: direction * 70,
                        scale: 0.94,
                      }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  prefersReduced
                    ? undefined
                    : {
                        opacity: 0,
                        x: direction * -70,
                        scale: 0.95,
                      }
                }
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full w-full max-w-[300px] items-center justify-center sm:max-w-[380px] lg:max-w-[440px]"
              >
                {/* Back-plane Floating Botanicals */}
                {slide.ingredients
                  .filter((ing) => ing.layer === "back")
                  .map((ing) => (
                    <motion.div
                      key={ing.id}
                      aria-hidden="true"
                      style={{
                        x: prefersReduced ? 0 : productOffsetX,
                        y: prefersReduced ? 0 : productOffsetY,
                      }}
                      animate={
                        prefersReduced
                          ? undefined
                          : {
                              y: [-7 * ing.depth, 7 * ing.depth, -7 * ing.depth],
                              rotate: [ing.rotate - 3, ing.rotate + 3, ing.rotate - 3],
                            }
                      }
                      transition={{
                        duration: ing.floatDuration,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`pointer-events-none absolute z-0 ${
                        ing.mobileClass
                          ? `${ing.mobileClass} lg:block`
                          : "hidden lg:block"
                      } ${ing.desktopClass}`}
                    >
                      <Image
                        src={ing.src}
                        alt={ing.alt}
                        width={420}
                        height={420}
                        className="h-auto w-full object-contain drop-shadow-[0_18px_28px_rgba(20,6,10,0.28)]"
                      />
                    </motion.div>
                  ))}

                {/* Realistic Grounding Product Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[5%] left-1/2 z-10 h-6 w-[52%] -translate-x-1/2 rounded-full blur-lg transition-colors duration-700"
                  style={{
                    background: isDark
                      ? "radial-gradient(ellipse at center, rgba(14, 2, 5, 0.78) 0%, rgba(14, 2, 5, 0) 75%)"
                      : "radial-gradient(ellipse at center, rgba(58, 7, 18, 0.32) 0%, rgba(58, 7, 18, 0) 75%)",
                  }}
                />

                {/* Central Hero Product Cutout */}
                <motion.div
                  style={{
                    x: prefersReduced ? 0 : productOffsetX,
                    y: prefersReduced ? 0 : productOffsetY,
                  }}
                  animate={
                    prefersReduced
                      ? undefined
                      : { y: [-5, 5, -5] }
                  }
                  transition={{
                    duration: 5.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative z-20 flex h-[86%] w-[78%] items-center justify-center"
                >
                  <Link
                    href={`/product/${slide.productSlug}`}
                    aria-label={`Inspect ${slide.headline} hero product`}
                    className="relative block h-full w-full focus-visible:outline-offset-4"
                  >
                    <Image
                      src={slide.productImage}
                      alt={slide.productAlt}
                      fill
                      priority={activeIndex === 0}
                      fetchPriority={activeIndex === 0 ? "high" : "auto"}
                      sizes="(max-width: 640px) 62vw, (max-width: 1024px) 44vw, 380px"
                      className="object-contain object-center drop-shadow-[0_28px_36px_rgba(24,6,10,0.34)] transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </Link>
                </motion.div>

                {/* Front-plane Floating Botanicals */}
                {slide.ingredients
                  .filter((ing) => ing.layer === "front")
                  .map((ing) => (
                    <motion.div
                      key={ing.id}
                      aria-hidden="true"
                      style={{
                        x: prefersReduced ? 0 : productOffsetX,
                        y: prefersReduced ? 0 : productOffsetY,
                      }}
                      animate={
                        prefersReduced
                          ? undefined
                          : {
                              y: [6 * ing.depth, -6 * ing.depth, 6 * ing.depth],
                              rotate: [ing.rotate + 3, ing.rotate - 3, ing.rotate + 3],
                            }
                      }
                      transition={{
                        duration: ing.floatDuration,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`pointer-events-none absolute z-30 ${
                        ing.mobileClass
                          ? `${ing.mobileClass} lg:block`
                          : "hidden lg:block"
                      } ${ing.desktopClass}`}
                    >
                      <Image
                        src={ing.src}
                        alt={ing.alt}
                        width={420}
                        height={420}
                        className="h-auto w-full object-contain drop-shadow-[0_22px_30px_rgba(20,6,10,0.32)]"
                      />
                    </motion.div>
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left Editorial Copy (Desktop Left Column / Mobile Bottom Stack - zero overlap with product) */}
          <div className="relative z-20 lg:order-1 lg:col-span-3 lg:self-end lg:pb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slide.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-md text-center lg:mx-0 lg:text-left"
              >
                <h1
                  className={`font-serif font-normal leading-[1.06] tracking-[-0.01em] text-[clamp(2.1rem,6.8vw,2.8rem)] lg:text-[clamp(2.5rem,3.4vw,3.5rem)] ${
                    isDark ? "text-ivory" : "text-burgundy-dark"
                  }`}
                >
                  {slide.headline}
                </h1>
                <p
                  className={`mt-2.5 text-sm leading-relaxed sm:text-base ${
                    isDark ? "text-champagne/85" : "text-charcoal/80"
                  }`}
                >
                  {slide.description}
                </p>
                <div className="mt-5 flex justify-center lg:mt-7 lg:justify-start">
                  <Link
                    href={slide.ctaHref}
                    className={`inline-flex h-12 items-center gap-3 px-7 text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                      isDark
                        ? "bg-champagne text-burgundy-dark hover:bg-ivory"
                        : "bg-burgundy text-champagne hover:bg-burgundy-dark"
                    }`}
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Editorial Balance Column (Desktop only) */}
          <div className="hidden lg:flex lg:order-3 lg:col-span-3 lg:flex-col lg:items-end lg:self-end lg:pb-8">
            <div
              className={`border-t pt-4 text-right max-w-[220px] ${
                isDark
                  ? "border-champagne/25 text-champagne/75"
                  : "border-burgundy/25 text-charcoal/75"
              }`}
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.22em]">
                Signature Formulation
              </p>
              <p
                className={`mt-1.5 font-serif text-lg ${
                  isDark ? "text-ivory" : "text-burgundy"
                }`}
              >
                {slide.giantWord}
              </p>
              <Link
                href={`/product/${slide.productSlug}`}
                className={`mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] underline-offset-4 hover:underline ${
                  isDark ? "text-champagne" : "text-burgundy"
                }`}
              >
                <span>View Formula</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Slider Controls: Previous / Markers / Pause / Next */}
        <div
          className={`relative z-30 mt-3 flex items-center justify-between gap-4 border-t pt-4 sm:mt-4 sm:pt-5 ${
            isDark ? "border-champagne/15" : "border-burgundy/15"
          }`}
        >
          {/* Slide Markers */}
          <nav
            aria-label="Hero slide pagination"
            className="flex items-center gap-2 sm:gap-3"
          >
            {HERO_SLIDES.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSlide(idx, idx > activeIndex ? 1 : -1, true)}
                  aria-current={isCurrent ? "true" : undefined}
                  aria-label={`Go to slide ${idx + 1}: ${item.giantWord}`}
                  className="group inline-flex min-h-[36px] min-w-[32px] items-center justify-center px-1 py-2 touch-manipulation"
                >
                  <span
                    className={`block h-[3px] rounded-full transition-all duration-300 ${
                      isCurrent
                        ? `w-9 sm:w-12 ${
                            isDark ? "bg-champagne" : "bg-burgundy"
                          }`
                        : `w-4 sm:w-5 ${
                            isDark
                              ? "bg-champagne/30 group-hover:bg-champagne/65"
                              : "bg-burgundy/25 group-hover:bg-burgundy/60"
                          }`
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Previous / Pause-Play / Next Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play slideshow" : "Pause slideshow"}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors touch-manipulation ${
                isDark
                  ? "border-champagne/30 text-champagne hover:border-champagne hover:bg-champagne/10"
                  : "border-burgundy/30 text-burgundy hover:border-burgundy hover:bg-burgundy/10"
              }`}
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors touch-manipulation ${
                isDark
                  ? "border-champagne/35 text-champagne hover:bg-champagne hover:text-burgundy-dark"
                  : "border-burgundy/35 text-burgundy hover:bg-burgundy hover:text-champagne"
              }`}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors touch-manipulation ${
                isDark
                  ? "border-champagne/35 text-champagne hover:bg-champagne hover:text-burgundy-dark"
                  : "border-burgundy/35 text-burgundy hover:bg-burgundy hover:text-champagne"
              }`}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
