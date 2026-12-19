import { MapPin, Phone } from "lucide-react";
import SectionHeading from "@/Components/SectionHeading";
import { GuaranteeIcon } from "@/Components/IconMap";
import MotionReveal, {
  MotionItem,
  MotionStagger,
} from "@/Components/MotionReveal";
import { siteData } from "@/Constants/data";

export default function Guarantees() {
  return (
    <section
      id="guarantees"
      className="py-16 lg:py-20 bg-surface-container-low border-b border-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14">
        {/* Standards & Guarantees */}
        <div className="flex flex-col gap-10">
          <MotionReveal>
            <SectionHeading
              eyebrow={siteData.guaranteesSection.eyebrow}
              title={siteData.guaranteesSection.title}
              description={siteData.guaranteesSection.description}
              align="center"
              tone="light"
            />
          </MotionReveal>

          <MotionStagger
            staggerDelay={0.08}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {siteData.guaranteesSection.items.map((item) => (
              <MotionItem key={item.id} distance={20}>
                <div className="group bg-surface-container-lowest border border-outline-variant hover:border-brand-red/60 rounded-md p-6 flex flex-col gap-3 h-full shadow-[0_1px_2px_rgba(24,28,32,0.03)] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
                  <div className="w-11 h-11 rounded-md bg-surface-container-low border border-outline-variant/80 group-hover:border-brand-red group-hover:bg-brand-red flex items-center justify-center transition-all duration-200">
                    <GuaranteeIcon
                      name={item.icon}
                      className="w-5 h-5 text-brand-red transition-colors duration-200 group-hover:text-white"
                    />
                  </div>
                  <h3 className="font-headline text-base font-bold text-on-surface leading-snug">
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

        {/* Service Areas Direct Telephone Band */}
        <MotionReveal>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 sm:p-8 flex flex-col gap-6 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/70 pb-5">
              <div className="flex flex-col gap-1.5">
                <div className="inline-flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{siteData.guaranteesSection.serviceAreasHeading}</span>
                </div>
                <p className="text-sm sm:text-[15px] text-on-surface-variant max-w-2xl">
                  {siteData.guaranteesSection.serviceAreasDescription}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {siteData.contact.phones.map((phone) => (
                <a
                  key={phone.id}
                  href={phone.href}
                  className="group flex items-center justify-between gap-4 p-4 rounded-md bg-surface-container-low border border-outline-variant hover:border-brand-red hover:bg-surface-container-lowest hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      {phone.area}
                    </span>
                    <span className="font-headline text-lg font-bold text-on-surface group-hover:text-primary tabular-nums transition-colors duration-150">
                      {phone.display}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant group-hover:border-brand-red group-hover:bg-brand-red group-hover:text-white group-hover:scale-105 flex items-center justify-center shrink-0 transition-all duration-200">
                    <Phone
                      className="w-4 h-4 transition-transform duration-200 group-hover:rotate-12"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
