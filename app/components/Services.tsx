import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/Components/SectionHeading";
import ServiceCard from "@/Components/ServiceCard";
import MotionReveal, {
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";

interface ServicesProps {
  showHeading?: boolean;
  showViewAll?: boolean;
}

export default function Services({
  showHeading = true,
  showViewAll = false,
}: ServicesProps) {
  return (
    <section
      id="services"
      className="py-16 lg:py-20 bg-surface border-b border-outline-variant/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10 lg:gap-12">
        {showHeading && (
          <MotionReveal>
            <SectionHeading
              eyebrow={siteData.servicesSection.eyebrow}
              title={siteData.servicesSection.title}
              description={siteData.servicesSection.description}
              align="center"
              tone="light"
              showRuleLines
            />
          </MotionReveal>
        )}

        <MotionStagger
          staggerDelay={0.07}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {siteData.servicesSection.items.map((service) => (
            <MotionItem key={service.id} distance={22}>
              <ServiceCard service={service} />
            </MotionItem>
          ))}
        </MotionStagger>

        {showViewAll && (
          <MotionReveal className="flex justify-center">
            <Link
              href={siteData.servicesSection.viewAllHref}
              className="group inline-flex items-center gap-2 bg-brand-charcoal hover:bg-brand-red text-white text-sm font-semibold px-6 py-3 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98]"
            >
              <span>{siteData.pages.homeServicesCtaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </MotionReveal>
        )}
      </div>
    </section>
  );
}
