import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuaranteeIcon } from "@/Components/IconMap";
import MotionReveal, {
  AnimatedAccentLine,
  ImageReveal,
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";

interface AboutProps {
  primaryCtaOverride?: { label: string; href: string };
}

export default function About({ primaryCtaOverride }: AboutProps) {
  const primary = primaryCtaOverride ?? siteData.aboutSection.primaryCTA;

  return (
    <section
      id="about"
      className="py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Authentic Supplied Roofer Photo */}
          <ImageReveal className="lg:col-span-5">
            <div className="group relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <Image
                src={siteData.aboutSection.image.src}
                alt={siteData.aboutSection.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </ImageReveal>

          {/* Editorial Content + 2x2 Trust Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <MotionReveal delay={0.08} className="md:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2.5">
                <AnimatedAccentLine
                  origin="left"
                  className="h-[2px] w-8 bg-brand-red shrink-0"
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {siteData.aboutSection.eyebrow}
                </span>
              </div>

              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface leading-tight text-balance">
                {siteData.aboutSection.title}
              </h2>

              <div className="flex flex-col gap-3">
                {siteData.aboutSection.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] text-on-surface-variant leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={primary.href}
                  className="cta-shine group inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>{primary.label}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href={siteData.aboutSection.secondaryCTA.href}
                  className="inline-flex items-center justify-center gap-2 border border-outline-variant hover:border-primary bg-surface-container-lowest text-on-surface text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <span>{siteData.aboutSection.secondaryCTA.label}</span>
                </Link>
              </div>
            </MotionReveal>

            {/* 2x2 Trust Cards */}
            <MotionStagger
              staggerDelay={0.07}
              initialDelay={0.1}
              className="md:col-span-5 grid grid-cols-2 gap-3.5"
            >
              {siteData.aboutSection.highlights.map((item) => (
                <MotionItem key={item.id} distance={16}>
                  <div className="group bg-surface-container-lowest border border-outline-variant hover:border-brand-red/60 rounded-md p-4 flex flex-col items-center text-center gap-2 h-full shadow-[0_1px_2px_rgba(24,28,32,0.03)] transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                    <div className="w-10 h-10 rounded-full bg-surface-container-low group-hover:bg-red-50 flex items-center justify-center transition-colors duration-200">
                      <GuaranteeIcon
                        name={item.icon}
                        className="w-5 h-5 text-brand-red transition-transform duration-200 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="font-headline text-sm font-bold text-on-surface leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-on-surface-variant leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </MotionItem>
              ))}
            </MotionStagger>
          </div>
        </div>
      </div>
    </section>
  );
}
