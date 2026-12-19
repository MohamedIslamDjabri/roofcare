import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  Phone,
  PlayCircle,
} from "lucide-react";
import { GuaranteeIcon } from "@/Components/IconMap";
import {
  AnimatedCounter,
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";
import AiVoiceTriggerButton from "./AiVoiceTriggerButton";
import {
  HeroEntrance,
  HeroHeadlineReveal,
  HeroParallaxFrame,
} from "./HeroMotion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-inverse-surface text-inverse-on-surface overflow-hidden"
    >
      {/* Full-bleed Background Photograph with Subtle Zoom Settle & Scroll Parallax */}
      <HeroParallaxFrame
        background={
          <Image
            src={siteData.hero.image.src}
            alt={siteData.hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            referrerPolicy="no-referrer"
          />
        }
      >
        {/* Architectural Gradient Scrim for Crisp WCAG Contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F141A]/95 via-[#0F141A]/75 to-[#0F141A]/20 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F141A]/70 via-transparent to-[#0F141A]/30 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          {/* Left Content Column */}
          <div className="max-w-2xl flex flex-col items-start gap-5">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-accent/80 bg-[#0F141A]/70 backdrop-blur-xs">
                <CheckCircle2
                  className="w-4 h-4 text-amber-accent shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-[13px] font-semibold text-amber-100">
                  {siteData.hero.badge}
                </span>
              </div>
            </HeroEntrance>

            <HeroHeadlineReveal delay={0.14}>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.1] text-white text-balance">
                {siteData.hero.title}
              </h1>
            </HeroHeadlineReveal>

            <HeroEntrance delay={0.26}>
              <p className="text-base sm:text-lg text-inverse-on-surface/90 leading-relaxed max-w-xl">
                {siteData.hero.description}
              </p>
            </HeroEntrance>

            <ul className="flex flex-col gap-2.5 pt-1">
              {siteData.hero.highlights.map((highlight, idx) => (
                <li key={highlight}>
                  <HeroEntrance delay={0.34 + idx * 0.06} direction="up">
                    <div className="flex items-start gap-2.5 text-sm sm:text-[15px] text-inverse-on-surface font-medium">
                      <CheckCircle2
                        className="w-5 h-5 text-amber-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </div>
                  </HeroEntrance>
                </li>
              ))}
            </ul>

            <HeroEntrance delay={0.58}>
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Link
                  href={siteData.hero.primaryCTA.href}
                  className="cta-shine group inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-primary text-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.98] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <ClipboardList className="w-4 h-4" aria-hidden="true" />
                  <span>{siteData.hero.primaryCTA.label}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href={siteData.hero.secondaryCTA.href}
                  className="group inline-flex items-center justify-center gap-2 bg-[#0F141A]/75 hover:bg-brand-charcoal text-white border border-white/60 hover:border-white font-semibold text-sm sm:text-[15px] px-6 py-3.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{siteData.hero.secondaryCTA.label}</span>
                  <PlayCircle
                    className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </Link>

                <AiVoiceTriggerButton variant="hero" />

                <a
                  href={siteData.hero.phoneCTA.href}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-inverse-on-surface hover:text-amber-300 px-2 py-2 transition-colors duration-200 tabular-nums"
                >
                  <Phone
                    className="w-4 h-4 text-amber-accent transition-transform duration-200 group-hover:rotate-12"
                    aria-hidden="true"
                  />
                  <span>{siteData.hero.phoneCTA.label}</span>
                </a>
              </div>
            </HeroEntrance>
          </div>

          {/* Right Experience Emblem */}
          <HeroEntrance
            delay={0.42}
            direction="right"
            className="hidden lg:flex shrink-0"
          >
            <div className="animate-float-subtle flex flex-col items-center justify-center bg-[#0F141A]/75 backdrop-blur-xs border border-white/25 hover:border-amber-accent/70 rounded-lg px-7 py-5 text-center shadow-lg transition-colors duration-300">
              <Award
                className="w-8 h-8 text-amber-accent mb-1.5"
                aria-hidden="true"
              />
              <AnimatedCounter
                value={siteData.hero.experienceBadgeValue}
                duration={1.3}
                className="font-display text-4xl font-extrabold text-white leading-none tabular-nums"
              />
              <span className="mt-1.5 text-xs font-bold tracking-widest text-amber-100 uppercase">
                {siteData.hero.experienceBadgeLine1}
              </span>
              <span className="text-[11px] font-semibold tracking-widest text-inverse-on-surface/85 uppercase">
                {siteData.hero.experienceBadgeLine2}
              </span>
            </div>
          </HeroEntrance>
        </div>
      </HeroParallaxFrame>

      {/* Trust Indicator Strip */}
      <div className="relative z-10 bg-surface-container-lowest text-on-surface border-b border-outline-variant">
        <MotionStagger
          staggerDelay={0.07}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {siteData.hero.stripItems.map((item) => (
            <MotionItem key={item.id} distance={14}>
              <div className="group flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-surface-container-low border border-outline-variant/70 group-hover:border-brand-red/50 group-hover:bg-red-50 flex items-center justify-center shrink-0 transition-all duration-200">
                  <GuaranteeIcon
                    name={item.icon}
                    className="w-5 h-5 text-brand-red transition-transform duration-200 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <h2 className="font-headline text-sm font-bold text-on-surface leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            </MotionItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
