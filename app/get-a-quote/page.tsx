import type { Metadata } from "next";
import { CheckCircle2, Phone, ShieldCheck, Star } from "lucide-react";
import PageHero from "@/Components/PageHero";
import MotionReveal from "@/Components/MotionReveal";
import ContactForm from "@/app/components/ContactForm";
import AiVoiceTriggerButton from "@/app/components/AiVoiceTriggerButton";
import OpenChatButton from "@/app/components/OpenChatButton";
import { siteData } from "@/Constants/data";

const quotePage = siteData.pages.getAQuote;

export const metadata: Metadata = {
  title: quotePage.seo.title,
  description: quotePage.seo.description,
  openGraph: {
    title: quotePage.seo.title,
    description: quotePage.seo.description,
    type: "website",
  },
};

export default function GetAQuotePage() {
  return (
    <>
      <PageHero
        eyebrow={quotePage.eyebrow}
        title={quotePage.title}
        subtitle={quotePage.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: siteData.navigation.cta.label },
        ]}
      />

      <section className="py-14 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Quote Form */}
          <MotionReveal className="lg:col-span-8">
            <ContactForm
              heading={quotePage.formHeading}
              description={quotePage.formDescription}
              idPrefix="quote"
            />
          </MotionReveal>

          {/* Right Reassurance Sidebar */}
          <aside className="lg:col-span-4 flex flex-col gap-5">
            <MotionReveal delay={0.08}>
              <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6 space-y-4 shadow-xs">
                <h2 className="font-headline text-lg font-bold text-on-surface">
                  {siteData.contact.expectationsHeading}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {siteData.contact.expectations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-on-surface"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-outline-variant/70 flex items-center gap-2">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 text-amber-accent fill-amber-accent"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-on-surface tabular-nums">
                    {siteData.company.ratingSummary}
                  </span>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.12}>
              <div className="rounded-lg border border-outline-variant bg-brand-charcoal text-white p-6 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-amber-accent font-headline font-bold text-base">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <h2>{quotePage.guaranteeCardTitle}</h2>
                </div>
                <p className="text-xs sm:text-sm text-inverse-on-surface/85 leading-relaxed">
                  {quotePage.guaranteeCardDescription}
                </p>
                <div className="pt-2 flex flex-col gap-2 border-t border-white/15">
                  {siteData.contact.phones.map((phone) => (
                    <a
                      key={phone.id}
                      href={phone.href}
                      className="flex items-center justify-between text-xs sm:text-sm text-white hover:text-amber-300 transition-colors tabular-nums"
                    >
                      <span className="text-inverse-on-surface/75">
                        {phone.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-bold">
                        <Phone className="w-3.5 h-3.5 text-amber-accent" aria-hidden="true" />
                        {phone.display}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.16}>
              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-6 space-y-3">
                <h2 className="font-headline text-sm font-bold text-on-surface">
                  {quotePage.assistantCalloutTitle}
                </h2>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {quotePage.assistantCalloutDescription}
                </p>
                <div className="flex flex-col gap-2 pt-1">
                  <AiVoiceTriggerButton variant="inline" className="w-full" />
                  <OpenChatButton
                    label={quotePage.openChatLabel}
                    className="w-full"
                  />
                </div>
              </div>
            </MotionReveal>
          </aside>
        </div>
      </section>
    </>
  );
}
