import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import PageHero from "@/Components/PageHero";
import MotionReveal from "@/Components/MotionReveal";
import ContactForm from "@/app/components/ContactForm";
import AiVoiceTriggerButton from "@/app/components/AiVoiceTriggerButton";
import { siteData } from "@/Constants/data";

const contactPage = siteData.pages.contact;

export const metadata: Metadata = {
  title: contactPage.seo.title,
  description: contactPage.seo.description,
  openGraph: {
    title: contactPage.seo.title,
    description: contactPage.seo.description,
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        subtitle={contactPage.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: siteData.navigation.items.find((i) => i.href === "/contact")?.label ?? contactPage.eyebrow },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={siteData.contact.phones[0].href}
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{siteData.contact.phones[0].display}</span>
          </a>
          <a
            href={siteData.topBar.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp hover:bg-success text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{siteData.contact.whatsappButtonLabel}</span>
          </a>
        </div>
      </PageHero>

      <section className="py-14 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Lines, WhatsApp & Business Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <MotionReveal>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 flex flex-col gap-4 shadow-xs">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-lg font-bold text-on-surface">
                    {siteData.contact.directLinesHeading}
                  </h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {siteData.contact.directLinesDescription}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {siteData.contact.phones.map((phone) => (
                    <a
                      key={phone.id}
                      href={phone.href}
                      className="group flex items-center justify-between gap-4 p-4 rounded-md bg-surface-container-low border border-outline-variant hover:border-brand-red hover:bg-surface-container-lowest hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                          {phone.area}
                        </span>
                        <span className="font-headline text-lg font-bold text-on-surface group-hover:text-primary tabular-nums transition-colors duration-150">
                          {phone.display}
                        </span>
                      </div>
                      <span className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-200">
                        <Phone
                          className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.06}>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 space-y-4 shadow-xs">
                <div className="flex items-center gap-2 text-brand-red font-headline text-base font-bold">
                  <Building2 className="w-5 h-5" aria-hidden="true" />
                  <h2>{contactPage.businessInfoTitle}</h2>
                </div>

                <dl className="divide-y divide-outline-variant/60 text-sm">
                  {contactPage.businessInfoItems.map((entry) => (
                    <div
                      key={entry.label}
                      className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                        {entry.label}
                      </dt>
                      <dd className="text-on-surface font-medium sm:text-right">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-md border border-outline-variant/70 p-3 leading-relaxed">
                  <MapPin
                    className="w-3.5 h-3.5 inline-block mr-1 text-brand-red -mt-0.5"
                    aria-hidden="true"
                  />
                  {contactPage.availabilityNote}
                </p>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 space-y-3 shadow-xs">
                <h2 className="font-headline text-base font-bold text-on-surface">
                  {contactPage.quickLinksTitle}
                </h2>
                <div className="flex flex-col gap-2">
                  {contactPage.quickLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="group flex items-center justify-between text-sm font-semibold text-on-surface hover:text-primary py-1.5 border-b border-outline-variant/40 last:border-b-0"
                    >
                      <span>{link.label}</span>
                      <ArrowRight
                        className="w-4 h-4 text-brand-red transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
                <div className="pt-2">
                  <AiVoiceTriggerButton variant="inline" className="w-full" />
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Column: Contact Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <ContactForm idPrefix="contact" />
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
