import Link from "next/link";
import { ChevronRight } from "lucide-react";
import MotionReveal, { AnimatedAccentLine } from "@/Components/MotionReveal";
import type { BreadcrumbItem } from "@/types";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  children?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-inverse-surface text-inverse-on-surface border-b border-outline/30 overflow-hidden">
      {/* Subtle architectural diagonal crimson accent glow */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-red/14 blur-3xl"
      />
      <AnimatedAccentLine
        immediate
        origin="left"
        delay={0.18}
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-brand-red via-brand-red/75 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-18 flex flex-col gap-5">
        <MotionReveal delay={0.02} distance={10}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-inverse-on-surface/75">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
                    {index > 0 && (
                      <ChevronRight
                        className="w-3.5 h-3.5 text-inverse-on-surface/45 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-white transition-colors duration-150"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={isLast ? "text-amber-200 font-semibold" : ""}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </MotionReveal>

        <MotionReveal delay={0.08} distance={14} className="max-w-3xl flex flex-col gap-3.5">
          <div className="inline-flex items-center gap-2.5">
            <AnimatedAccentLine
              immediate
              origin="left"
              delay={0.1}
              className="h-[2px] w-8 bg-brand-red shrink-0"
            />
            <span className="text-xs font-semibold uppercase tracking-wider text-inverse-primary">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.12] text-white text-balance">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-inverse-on-surface/85 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </MotionReveal>

        {children && (
          <MotionReveal delay={0.16} distance={12} className="pt-1">
            {children}
          </MotionReveal>
        )}
      </div>
    </section>
  );
}
