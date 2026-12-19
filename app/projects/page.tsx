import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/Components/PageHero";
import MotionReveal from "@/Components/MotionReveal";
import Gallery from "@/app/components/Gallery";
import QuoteCTA from "@/app/components/QuoteCTA";
import { siteData } from "@/Constants/data";

const projects = siteData.pages.projects;

export const metadata: Metadata = {
  title: projects.seo.title,
  description: projects.seo.description,
  openGraph: {
    title: projects.seo.title,
    description: projects.seo.description,
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow={projects.eyebrow}
        title={projects.title}
        subtitle={projects.subtitle}
        breadcrumbs={[
          { label: siteData.pages.homeLabel, href: "/" },
          { label: projects.eyebrow },
        ]}
      >
        <p className="text-xs sm:text-sm text-inverse-on-surface/75 max-w-2xl">
          {projects.note}
        </p>
      </PageHero>

      <Gallery showHeading={false} showFilters />

      {/* Planning a Similar Project Band */}
      <section className="py-14 lg:py-16 bg-surface border-t border-outline-variant">
        <MotionReveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-headline text-2xl font-bold text-on-surface">
              {projects.ctaHeading}
            </h2>
            <p className="text-sm sm:text-[15px] text-on-surface-variant leading-relaxed">
              {projects.ctaDescription}
            </p>
          </div>
          <Link
            href={projects.ctaButton.href}
            className="group shrink-0 inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-white text-sm font-semibold px-6 py-3.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span>{projects.ctaButton.label}</span>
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
