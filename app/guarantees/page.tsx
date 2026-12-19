import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Star } from "lucide-react";
import PageHero from "@/Components/PageHero";
import { GuaranteeIcon } from "@/Components/IconMap";
import { MotionItem, MotionStagger } from "@/Components/MotionReveal";
import Testimonials from "@/app/components/Testimonials";
import QuoteCTA from "@/app/components/QuoteCTA";
import { siteData } from "@/Constants/data";
import { cn } from "@/lib/utils";

const guarantees = siteData.pages.guarantees;

export const metadata: Metadata = {
  title: guarantees.seo.title,
  description: guarantees.seo.description,
  openGraph: {
    title: guarantees.seo.title,
    description: guarantees.seo.description,
    type: "website",
  },
};

export default function GuaranteesPage() {
  return (
    <>
      <PageHero
        eyebrow={guarantees.eyebrow}
        title={guarantees.title}
        subtitle={guarantees.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: guarantees.eyebrow },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={siteData.hero.primaryCTA.href}
            className="group inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98]"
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

      {/* Guarantees & Standards Grid */}
      <section className="py-16 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
          <MotionStagger
            staggerDelay={0.07}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {guarantees.cards.map((card) => {
              const isWarning = card.accent === "warning";
              return (
                <MotionItem key={card.id} distance={18}>
                  <article className="group h-full bg-surface-container-lowest border border-outline-variant rounded-md p-7 lg:p-8 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/60 hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "w-11 h-11 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-200",
                          isWarning
                            ? "bg-amber-50 border-amber-200 text-warning group-hover:bg-warning group-hover:border-warning group-hover:text-white"
                            : "bg-surface-container-low border-outline-variant/80 text-primary group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white"
                        )}
                      >
                        {isWarning ? (
                          <Star
                            className="w-5 h-5 fill-current"
                            aria-hidden="true"
                          />
                        ) : (
                          <GuaranteeIcon
                            name={card.icon}
                            className="w-5 h-5"
                          />
                        )}
                      </div>
                      <h2 className="font-headline text-xl font-bold text-on-surface tabular-nums">
                        {card.title}
                      </h2>
                    </div>
                    <p className="text-[15px] text-on-surface-variant leading-relaxed">
                      {card.description}
                    </p>
                  </article>
                </MotionItem>
              );
            })}
          </MotionStagger>

          {/* Service Areas Callout */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                {guarantees.serviceAreasHeading}
              </h2>
              <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
                {guarantees.serviceAreasDescription}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {siteData.contact.phones.map((phone) => (
                <a
                  key={phone.id}
                  href={phone.href}
                  className="inline-flex items-center gap-2 rounded-md border border-outline-variant bg-surface-container-low hover:border-brand-red hover:text-primary px-4 py-2.5 text-sm font-semibold text-on-surface transition-colors tabular-nums"
                >
                  <Phone
                    className="w-4 h-4 text-brand-red shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    {phone.area}: {phone.display}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <QuoteCTA />
    </>
  );
}
