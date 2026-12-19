import Link from "next/link";
import { ArrowRight, Award, Mail, ShieldCheck, Star } from "lucide-react";
import MotionReveal, { AnimatedCounter } from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";
import AiVoiceTriggerButton from "./AiVoiceTriggerButton";

export default function QuoteCTA() {
  return (
    <section className="relative bg-inverse-surface text-inverse-on-surface overflow-hidden border-b border-outline/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Charcoal Headline Block */}
        <MotionReveal
          direction="right"
          className="lg:col-span-5 px-4 sm:px-6 lg:px-8 py-10 lg:py-12 flex flex-col justify-center gap-2 bg-inverse-surface"
        >
          <h2 className="font-headline text-2xl sm:text-[28px] font-bold text-white leading-tight text-balance">
            {siteData.quoteCta.title}
          </h2>
          <p className="text-sm sm:text-[15px] text-inverse-on-surface/85 leading-relaxed">
            {siteData.quoteCta.description}
          </p>
        </MotionReveal>

        {/* Center Crimson Angled CTA Band */}
        <MotionReveal
          delay={0.08}
          className="lg:col-span-4 px-6 py-8 lg:py-12 bg-brand-red flex flex-col items-center justify-center gap-2.5 lg:[clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]"
        >
          <Link
            href={siteData.quoteCta.primaryCTA.href}
            className="cta-shine group inline-flex items-center justify-center gap-2 border border-white/90 hover:bg-white hover:text-primary text-white text-sm font-semibold px-6 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>{siteData.quoteCta.primaryCTA.label}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <AiVoiceTriggerButton variant="banner" />
        </MotionReveal>

        {/* Right Trust Badges Band */}
        <MotionReveal
          delay={0.14}
          direction="left"
          className="lg:col-span-3 px-4 sm:px-6 lg:px-8 py-8 lg:py-10 bg-surface-container-low text-on-surface flex items-center justify-around gap-4"
        >
          {siteData.quoteCta.badges.map((badge) => {
            if (badge.type === "rating") {
              return (
                <div
                  key={badge.id}
                  className="flex flex-col items-center text-center gap-1 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <AnimatedCounter
                    value={badge.value}
                    className="font-headline text-lg font-extrabold text-on-surface leading-none tabular-nums"
                  />
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3 h-3 text-amber-accent fill-amber-accent"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-on-surface-variant">
                    {badge.label}
                  </span>
                </div>
              );
            }

            if (badge.type === "experience") {
              return (
                <div
                  key={badge.id}
                  className="flex flex-col items-center text-center gap-1 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Award
                    className="w-6 h-6 text-brand-charcoal"
                    aria-hidden="true"
                  />
                  <AnimatedCounter
                    value={badge.value}
                    className="font-headline text-base font-extrabold text-on-surface leading-none tabular-nums"
                  />
                  <span className="text-[11px] font-semibold text-on-surface-variant leading-tight">
                    {badge.label}
                  </span>
                </div>
              );
            }

            return (
              <div
                key={badge.id}
                className="flex flex-col items-center text-center gap-1 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <ShieldCheck
                  className="w-6 h-6 text-brand-charcoal"
                  aria-hidden="true"
                />
                <span className="font-headline text-sm font-extrabold text-on-surface leading-none">
                  {badge.value}
                </span>
                <span className="text-[11px] font-semibold text-on-surface-variant leading-tight">
                  {badge.label}
                </span>
              </div>
            );
          })}
        </MotionReveal>
      </div>
    </section>
  );
}
