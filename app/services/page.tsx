import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import PageHero from "@/Components/PageHero";
import SectionHeading from "@/Components/SectionHeading";
import MotionReveal, {
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import Services from "@/app/components/Services";
import QuoteCTA from "@/app/components/QuoteCTA";
import { siteData } from "@/Constants/data";

const servicesPage = siteData.pages.services;

export const metadata: Metadata = {
  title: servicesPage.seo.title,
  description: servicesPage.seo.description,
  openGraph: {
    title: servicesPage.seo.title,
    description: servicesPage.seo.description,
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesPage.eyebrow}
        title={servicesPage.title}
        subtitle={servicesPage.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: siteData.servicesSection.title },
        ]}
      />

      <Services showHeading={false} />

      {/* 4-Step Working Process */}
      <section className="py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <MotionReveal>
            <SectionHeading
              eyebrow={servicesPage.processEyebrow}
              title={servicesPage.processTitle}
              description={servicesPage.processDescription}
              align="center"
              tone="light"
              showRuleLines
            />
          </MotionReveal>

          <MotionStagger
            staggerDelay={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {servicesPage.processSteps.map((item) => (
              <MotionItem key={item.step} distance={18}>
                <div className="h-full rounded-lg border border-outline-variant bg-surface-container-lowest p-6 flex flex-col gap-3 shadow-xs hover:border-brand-red/50 transition-colors duration-200">
                  <span className="font-display text-3xl font-extrabold text-brand-red/90 tabular-nums leading-none">
                    {item.step}
                  </span>
                  <h3 className="font-headline text-base font-bold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* FAQ Teaser Band */}
      <section className="py-12 lg:py-14 bg-surface-container-lowest border-b border-outline-variant">
        <MotionReveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-md bg-red-50 border border-brand-red/25 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5 text-brand-red" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="font-headline text-xl font-bold text-on-surface">
                {servicesPage.faqTeaserTitle}
              </h2>
              <p className="text-sm text-on-surface-variant max-w-xl leading-relaxed">
                {servicesPage.faqTeaserDescription}
              </p>
            </div>
          </div>

          <Link
            href={servicesPage.faqTeaserCta.href}
            className="group shrink-0 inline-flex items-center gap-2 border border-outline-variant hover:border-brand-red hover:text-primary bg-surface text-on-surface text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200"
          >
            <span>{servicesPage.faqTeaserCta.label}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </MotionReveal>
      </section>

      <QuoteCTA />
    </>
  );
}
