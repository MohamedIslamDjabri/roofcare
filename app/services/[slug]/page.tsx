import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/Components/PageHero";
import { ServiceIcon } from "@/Components/IconMap";
import ServiceCard from "@/Components/ServiceCard";
import SectionHeading from "@/Components/SectionHeading";
import MotionReveal, {
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import QuoteCTA from "@/app/components/QuoteCTA";
import { siteData } from "@/Constants/data";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return siteData.servicesSection.items.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = siteData.servicesSection.items.find(
    (item) => item.slug === slug
  );
  if (!service) {
    return { title: siteData.pages.services.seo.title };
  }
  return {
    title: service.seo.title,
    description: service.seo.description,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = siteData.servicesSection.items.find(
    (item) => item.slug === slug
  );

  if (!service) {
    notFound();
  }

  const detail = siteData.pages.services.detail;
  const relatedProjects = siteData.gallerySection.items.filter(
    (item) => item.category === service.galleryCategory
  );
  const relatedFaqs = siteData.pages.faq.items.filter(
    (faq) => faq.relatedServiceSlug === service.slug
  );
  const otherServices = siteData.servicesSection.items
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={siteData.servicesSection.eyebrow}
        title={service.title}
        subtitle={service.shortDescription}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: siteData.servicesSection.title, href: "/services" },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={service.quoteHref}
            className="group inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span>{service.quoteLabel}</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{detail.backToServicesLabel}</span>
          </Link>
        </div>
      </PageHero>

      {/* Main Content + Sidebar */}
      <section className="py-14 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Detailed Column */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            <MotionReveal>
              <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden border border-outline-variant bg-surface-container shadow-md">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </MotionReveal>

            <MotionReveal delay={0.05} className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-surface-container-lowest border border-outline-variant flex items-center justify-center shrink-0">
                  <ServiceIcon
                    name={service.icon}
                    className="w-5 h-5 text-brand-red"
                  />
                </div>
                <h2 className="font-headline text-2xl font-bold text-on-surface">
                  {detail.overviewHeading}
                </h2>
              </div>

              {service.detailedOverview.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[15px] text-on-surface-variant leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </MotionReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <MotionReveal
                delay={0.06}
                className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6 space-y-4 shadow-xs"
              >
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  {detail.includedHeading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-on-surface"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </MotionReveal>

              <MotionReveal
                delay={0.12}
                className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6 space-y-4 shadow-xs"
              >
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  {detail.benefitsHeading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-on-surface"
                    >
                      <ShieldCheck
                        className="w-4 h-4 text-brand-red shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </MotionReveal>
            </div>

            {/* Service-Specific FAQs */}
            {relatedFaqs.length > 0 && (
              <MotionReveal className="space-y-4">
                <h3 className="font-headline text-xl font-bold text-on-surface">
                  {detail.relatedFaqsTitle}
                </h3>
                <div className="flex flex-col gap-3">
                  {relatedFaqs.map((faq) => (
                    <div
                      key={faq.id}
                      className="rounded-lg border border-outline-variant bg-surface-container-lowest p-5 space-y-2"
                    >
                      <h4 className="font-headline text-sm sm:text-base font-bold text-on-surface">
                        {faq.question}
                      </h4>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </MotionReveal>
            )}
          </div>

          {/* Right Sticky Conversion Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
            <MotionReveal delay={0.1}>
              <div className="rounded-lg border border-outline-variant bg-surface-container-lowest overflow-hidden shadow-sm">
                <div className="bg-brand-charcoal text-white p-5 space-y-1.5">
                  <h3 className="font-headline text-lg font-bold">
                    {detail.sidebarCardTitle}
                  </h3>
                  <p className="text-xs text-inverse-on-surface/85 leading-relaxed">
                    {detail.sidebarCardDescription}
                  </p>
                </div>

                <div className="p-5 flex flex-col gap-4">
                  <Link
                    href={service.quoteHref}
                    className="group w-full inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-5 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span>{service.quoteLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <a
                    href={siteData.topBar.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-whatsapp hover:bg-success text-white text-sm font-semibold px-5 py-3 rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{siteData.contact.whatsappButtonLabel}</span>
                  </a>

                  <div className="pt-3 border-t border-outline-variant/70 flex flex-col gap-2.5">
                    {siteData.contact.phones.map((phone) => (
                      <a
                        key={phone.id}
                        href={phone.href}
                        className="flex items-center justify-between gap-2 text-sm hover:text-primary transition-colors tabular-nums"
                      >
                        <span className="text-on-surface-variant font-medium">
                          {phone.area}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-bold text-on-surface">
                          <Phone className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                          {phone.display}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.14}>
              <div className="rounded-lg border border-outline-variant bg-surface-container-low p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-brand-red font-headline font-bold text-sm">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <span>{siteData.pages.getAQuote.guaranteeCardTitle}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {siteData.pages.getAQuote.guaranteeCardDescription}
                </p>
              </div>
            </MotionReveal>
          </aside>
        </div>
      </section>

      {/* Related Gallery Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-14 lg:py-16 bg-inverse-surface text-inverse-on-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
            <MotionReveal>
              <SectionHeading
                eyebrow={detail.relatedProjectsEyebrow}
                title={detail.relatedProjectsTitle}
                align="left"
                tone="dark"
              />
            </MotionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  href="/projects"
                  className="group rounded-md border border-outline/40 bg-[#1F2429] overflow-hidden hover:border-brand-red transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-inverse-primary">
                      {project.categoryLabel}
                    </span>
                    <h3 className="font-headline text-sm font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs text-inverse-on-surface/80 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Services Cross-Navigation */}
      <section className="py-16 lg:py-20 bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-9">
          <MotionReveal>
            <SectionHeading
              eyebrow={siteData.servicesSection.eyebrow}
              title={detail.otherServicesTitle}
              align="center"
              tone="light"
              showRuleLines
            />
          </MotionReveal>

          <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((other) => (
              <MotionItem key={other.id}>
                <ServiceCard service={other} />
              </MotionItem>
            ))}
          </MotionStagger>
        </div>
      </section>

      <QuoteCTA />
    </>
  );
}
