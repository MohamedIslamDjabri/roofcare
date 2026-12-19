import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/Components/IconMap";
import type { ServiceItem } from "@/types";

interface ServiceCardProps {
  service: ServiceItem;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary/80 hover:shadow-[0_18px_36px_rgba(24,28,32,0.13)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
          <Image
            src={service.image.src}
            alt={service.image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="relative px-6 pb-4 pt-9 flex flex-col items-center text-center">
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-surface-container-lowest border border-outline-variant/80 shadow-sm flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:border-brand-red group-hover:bg-brand-red group-hover:shadow-lg">
            <ServiceIcon
              name={service.icon}
              className="w-6 h-6 text-brand-red transition-all duration-300 group-hover:text-white group-hover:scale-110 group-hover:-rotate-6"
            />
          </div>

          <h3 className="font-headline text-lg font-bold text-on-surface leading-snug transition-colors duration-200 group-hover:text-primary">
            {service.title}
          </h3>
          <p className="mt-2 text-sm text-on-surface-variant leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </div>

      <div className="px-6 pb-5 pt-3 border-t border-outline-variant/50 flex justify-center">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-brand-red transition-colors duration-150">
          <span>{service.ctaLabel}</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        </span>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-brand-red scale-x-0 origin-left transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </Link>
  );
}
