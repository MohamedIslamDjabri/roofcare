"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { PREMIUM_EASE } from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";
import type { FaqCategoryId } from "@/types";
import { cn } from "@/lib/utils";

export default function FaqAccordion() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(
    siteData.pages.faq.items[0]?.id ?? null
  );

  const faqCfg = siteData.pages.faq;

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return faqCfg.items.filter((item) => {
      const categoryMatch =
        activeCategory === "all" || item.category === activeCategory;
      const queryMatch =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query);
      return categoryMatch && queryMatch;
    });
  }, [activeCategory, searchQuery, faqCfg.items]);

  return (
    <div className="flex flex-col gap-8">
      {/* Search + Category Filter Controls */}
      <div className="flex flex-col gap-4">
        <div className="relative max-w-xl mx-auto w-full">
          <Search
            className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={faqCfg.searchPlaceholder}
            className="w-full rounded-md border border-outline-variant bg-surface-container-lowest pl-10 pr-4 py-3 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-brand-red/25 focus:border-brand-red transition-colors shadow-xs"
          />
        </div>

        <div
          role="tablist"
          aria-label={faqCfg.title}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {faqCfg.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "relative px-4 py-2 rounded-md text-xs sm:text-sm font-semibold border transition-colors duration-200 cursor-pointer overflow-hidden",
                  isSelected
                    ? "text-white border-brand-red"
                    : "bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary hover:text-primary"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="faq-filter-active"
                    transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                    className="absolute inset-0 bg-brand-red"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-8 text-center text-sm text-on-surface-variant">
          {faqCfg.emptyState}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto w-full flex flex-col gap-3">
          {filteredItems.map((item) => {
            const isOpen = openId === item.id;
            const relatedService = item.relatedServiceSlug
              ? siteData.servicesSection.items.find(
                  (s) => s.slug === item.relatedServiceSlug
                )
              : null;

            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-lg border bg-surface-container-lowest overflow-hidden transition-all duration-200",
                  isOpen
                    ? "border-brand-red/60 shadow-sm"
                    : "border-outline-variant hover:border-outline"
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-headline text-sm sm:text-base font-bold text-on-surface leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-brand-red shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: PREMIUM_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0 text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/50 flex flex-col gap-3">
                        <p className="pt-3">{item.answer}</p>
                        {relatedService && (
                          <Link
                            href={`/services/${relatedService.slug}`}
                            className="group self-start inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-brand-red transition-colors"
                          >
                            <span>{relatedService.title}</span>
                            <ArrowRight
                              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
