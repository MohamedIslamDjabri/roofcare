import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import PageHero from "@/Components/PageHero";
import SectionHeading from "@/Components/SectionHeading";
import { GuaranteeIcon } from "@/Components/IconMap";
import MotionReveal, {
  AnimatedAccentLine,
  AnimatedCounter,
  ImageReveal,
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import Guarantees from "@/app/components/Guarantees";
import Testimonials from "@/app/components/Testimonials";
import QuoteCTA from "@/app/components/QuoteCTA";
import { siteData } from "@/Constants/data";

const about = siteData.pages.about;

export const metadata: Metadata = {
  title: about.seo.title,
  description: about.seo.description,
  openGraph: {
    title: about.seo.title,
    description: about.seo.description,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle={about.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: about.eyebrow },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={siteData.hero.primaryCTA.href}
            className="cta-shine group inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98]"
          >
            <span>{siteData.hero.primaryCTA.label}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <a
            href={siteData.contact.phones[0].href}
            className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-amber-accent" aria-hidden="true" />
            <span>{siteData.contact.phones[0].display}</span>
          </a>
        </div>
      </PageHero>

      {/* Company Story & Key Figures */}
      <section className="py-16 lg:py-20 bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <ImageReveal className="lg:col-span-5">
              <div className="group relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-outline-variant bg-surface-container shadow-md">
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

            <MotionReveal delay={0.08} className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2.5">
                <AnimatedAccentLine
                  origin="left"
                  className="h-[2px] w-8 bg-brand-red shrink-0"
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {about.storyEyebrow}
                </span>
              </div>

              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface leading-tight text-balance">
                {about.storyTitle}
              </h2>

              <div className="flex flex-col gap-3.5">
                {about.storyParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] text-on-surface-variant leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </MotionReveal>
          </div>

          {/* Stats Band */}
          <MotionStagger
            staggerDelay={0.07}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {about.stats.map((stat) => (
              <MotionItem key={stat.id} distance={14}>
                <div className="rounded-lg border border-outline-variant bg-surface-container-low p-6 text-center flex flex-col items-center gap-1.5">
                  <AnimatedCounter
                    value={stat.value}
                    className="font-display text-3xl sm:text-4xl font-extrabold text-brand-red tabular-nums leading-none"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-on-surface">
                    {stat.label}
                  </span>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <MotionReveal>
            <SectionHeading
              eyebrow={about.valuesEyebrow}
              title={about.valuesTitle}
              description={about.valuesDescription}
              align="center"
              tone="light"
              showRuleLines
            />
          </MotionReveal>

          <MotionStagger
            staggerDelay={0.07}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {about.values.map((value) => (
              <MotionItem key={value.id} distance={18}>
                <div className="group h-full rounded-md border border-outline-variant bg-surface-container-lowest p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/60 hover:shadow-md">
                  <div className="w-11 h-11 rounded-md bg-surface-container-low border border-outline-variant/80 group-hover:bg-brand-red group-hover:border-brand-red flex items-center justify-center transition-colors duration-200">
                    <GuaranteeIcon
                      name={value.icon}
                      className="w-5 h-5 text-brand-red group-hover:text-white transition-colors duration-200"
                    />
                  </div>
                  <h3 className="font-headline text-base font-bold text-on-surface">
                    {value.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <Guarantees />
      <Testimonials />
      <QuoteCTA />
    </>
  );
}
