import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import PageHero from "@/Components/PageHero";
import MotionReveal from "@/Components/MotionReveal";
import FaqAccordion from "@/app/components/FaqAccordion";
import AiVoiceTriggerButton from "@/app/components/AiVoiceTriggerButton";
import OpenChatButton from "@/app/components/OpenChatButton";
import QuoteCTA from "@/app/components/QuoteCTA";
import { siteData } from "@/Constants/data";

const faqPage = siteData.pages.faq;

export const metadata: Metadata = {
  title: faqPage.seo.title,
  description: faqPage.seo.description,
  openGraph: {
    title: faqPage.seo.title,
    description: faqPage.seo.description,
    type: "website",
  },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow={faqPage.eyebrow}
        title={faqPage.title}
        subtitle={faqPage.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: faqPage.eyebrow },
        ]}
      />

      <section className="py-14 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion />
        </div>
      </section>

      {/* Still Have a Question Band */}
      <section className="py-14 lg:py-16 bg-surface-container-low border-b border-outline-variant">
        <MotionReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-5">
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-on-surface">
            {faqPage.stillHaveTitle}
          </h2>
          <p className="text-sm sm:text-[15px] text-on-surface-variant max-w-2xl leading-relaxed">
            {faqPage.stillHaveDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <AiVoiceTriggerButton variant="inline" />
            <OpenChatButton label={faqPage.openChatLabel} />
            <a
              href={siteData.contact.phones[0].href}
              className="inline-flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest hover:border-brand-red text-on-surface text-sm font-semibold px-5 py-3 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-brand-red" aria-hidden="true" />
              <span>{siteData.contact.phones[0].display}</span>
            </a>
            <Link
              href={siteData.pages.secondaryCta.href}
              className="group inline-flex items-center gap-2 rounded-md bg-brand-charcoal hover:bg-brand-red text-white text-sm font-semibold px-5 py-3 transition-colors"
            >
              <span>{siteData.pages.secondaryCta.label}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </MotionReveal>
      </section>

      <QuoteCTA />
    </>
  );
}
