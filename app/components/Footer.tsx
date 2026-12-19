import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import MotionReveal from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";

export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-inverse-on-surface border-t border-outline/30 mt-auto">
      <MotionReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="inline-block self-start bg-surface-container-lowest p-1.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label={siteData.company.name}
          >
            <Image
              src={siteData.company.logo.src}
              alt={siteData.company.logo.alt}
              width={140}
              height={77}
              className="h-12 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>
          <p className="text-sm text-inverse-on-surface/80 leading-relaxed">
            {siteData.footer.description}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-base font-bold text-white">
            {siteData.footer.quickLinksTitle}
          </h3>
          <ul className="flex flex-col gap-2">
            {siteData.footer.quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block text-sm text-inverse-on-surface/80 hover:text-inverse-primary hover:translate-x-0.5 transition-all duration-150"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Roofing Services Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-base font-bold text-white">
            {siteData.footer.servicesTitle}
          </h3>
          <ul className="flex flex-col gap-2">
            {siteData.servicesSection.items.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-block text-sm text-inverse-on-surface/80 hover:text-inverse-primary hover:translate-x-0.5 transition-all duration-150"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Service Areas */}
        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-base font-bold text-white">
            {siteData.footer.contactTitle}
          </h3>
          <ul className="flex flex-col gap-2.5 text-sm">
            {siteData.contact.phones.map((phone) => (
              <li key={phone.id} className="flex items-center gap-2">
                <Phone
                  className="w-3.5 h-3.5 text-brand-red shrink-0"
                  aria-hidden="true"
                />
                <span className="text-inverse-on-surface/80">
                  {phone.area}:{" "}
                  <a
                    href={phone.href}
                    className="text-white hover:text-inverse-primary tabular-nums transition-colors duration-150"
                  >
                    {phone.display}
                  </a>
                </span>
              </li>
            ))}

            <li className="flex items-center gap-2 pt-1">
              <MapPin
                className="w-3.5 h-3.5 text-brand-red shrink-0"
                aria-hidden="true"
              />
              <span className="text-inverse-on-surface/85">
                {siteData.company.location}
              </span>
            </li>

            <li className="pt-1 text-inverse-on-surface/80">
              {siteData.footer.websiteLabel}{" "}
              <span className="text-white font-medium">
                {siteData.company.website}
              </span>
            </li>

            <li className="pt-2">
              <a
                href={siteData.topBar.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp hover:bg-success text-white text-xs font-semibold px-3.5 py-2 rounded-md transition-colors duration-150"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{siteData.topBar.whatsappLabel}</span>
              </a>
            </li>
          </ul>
        </div>
      </MotionReveal>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-outline/30 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-inverse-on-surface/75">
          <p>{siteData.footer.copyright}</p>
          <p>{siteData.footer.bottomBadge}</p>
        </div>
      </div>
    </footer>
  );
}
