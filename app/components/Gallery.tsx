"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import SectionHeading from "@/Components/SectionHeading";
import GalleryCard from "@/Components/GalleryCard";
import MotionReveal, { PREMIUM_EASE } from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";
import type { GalleryCategoryId, GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryProps {
  featuredOnly?: boolean;
  showHeading?: boolean;
  showFilters?: boolean;
}

export default function Gallery({
  featuredOnly = false,
  showHeading = true,
  showFilters = true,
}: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategoryId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    const base = featuredOnly
      ? siteData.gallerySection.items.slice(0, siteData.pages.featuredProjectsCount)
      : siteData.gallerySection.items;

    if (!showFilters || activeFilter === "all") {
      return base;
    }
    return base.filter((item) => item.category === activeFilter);
  }, [activeFilter, featuredOnly, showFilters]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
      if (event.key === "ArrowLeft") handlePrev();
      if (event.key === "ArrowRight") handleNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, handleClose, handlePrev, handleNext]);

  const handleOpenItem = (item: GalleryItem) => {
    const idx = filteredItems.findIndex((entry) => entry.id === item.id);
    if (idx >= 0) {
      setLightboxIndex(idx);
    }
  };

  const handleFilterChange = (filterId: GalleryCategoryId) => {
    setActiveFilter(filterId);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="py-16 lg:py-20 bg-inverse-surface text-inverse-on-surface scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9">
        {showHeading && (
          <MotionReveal>
            <SectionHeading
              eyebrow={siteData.gallerySection.eyebrow}
              title={siteData.gallerySection.title}
              description={siteData.gallerySection.description}
              align="center"
              tone="dark"
              showRuleLines
            />
          </MotionReveal>
        )}

        {/* Category Filter Bar */}
        {showFilters && (
          <MotionReveal delay={0.08}>
            <div
              role="tablist"
              aria-label={siteData.gallerySection.title}
              className="flex flex-wrap items-center justify-center gap-2.5"
            >
              {siteData.gallerySection.filters.map((filter) => {
                const isSelected = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleFilterChange(filter.id)}
                    className={cn(
                      "relative px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer border overflow-hidden",
                      isSelected
                        ? "text-white border-brand-red"
                        : "bg-[#22272C] text-inverse-on-surface/90 border-outline/40 hover:border-inverse-primary hover:text-white"
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="gallery-filter-active"
                        transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                        className="absolute inset-0 bg-brand-red -z-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </MotionReveal>
        )}

        {/* Animated Project Cards Grid */}
        {filteredItems.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: PREMIUM_EASE,
                  }}
                >
                  <GalleryCard item={item} onOpen={handleOpenItem} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <p className="text-center text-inverse-on-surface/75 py-8">
            {siteData.gallerySection.emptyState}
          </p>
        )}

        {featuredOnly && (
          <MotionReveal delay={0.1} className="flex justify-center pt-1">
            <Link
              href={siteData.gallerySection.viewMoreHref}
              className="cta-shine group inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-6 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.98]"
            >
              <span>{siteData.pages.homeProjectsCtaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MotionReveal>
        )}
      </div>

      {/* Accessible Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={siteData.gallerySection.lightboxLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-brand-charcoal/95 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: PREMIUM_EASE }}
              className="max-w-4xl w-full flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-inverse-primary">
                    {activeItem.categoryLabel} • {lightboxIndex + 1} /{" "}
                    {filteredItems.length}
                  </span>
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-inverse-on-surface/80 max-w-2xl">
                    {activeItem.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={siteData.gallerySection.closeLabel}
                  className="w-10 h-10 shrink-0 rounded-md bg-[#22272C] border border-outline/50 text-white hover:border-inverse-primary hover:bg-brand-red flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full rounded-md overflow-hidden border border-outline/40 bg-[#0F141A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.015 }}
                    transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={activeItem.image.src}
                      alt={activeItem.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#22272C] border border-outline/50 text-white text-sm font-semibold hover:border-inverse-primary transition-all duration-150 active:scale-[0.98] cursor-pointer"
                >
                  <ArrowLeft
                    className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>{siteData.gallerySection.previousLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#22272C] border border-outline/50 text-white text-sm font-semibold hover:border-inverse-primary transition-all duration-150 active:scale-[0.98] cursor-pointer"
                >
                  <span>{siteData.gallerySection.nextLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
