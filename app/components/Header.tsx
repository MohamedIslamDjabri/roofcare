"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { PREMIUM_EASE } from "@/Components/MotionReveal";
import ScrollProgress from "@/Components/ScrollProgress";
import { siteData } from "@/Constants/data";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavClick = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <>
      {/* Top Information Bar */}
      <div className="bg-inverse-surface text-inverse-on-surface border-b border-outline/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <div className="flex items-center gap-2 shrink-0">
            <ShieldCheck
              className="w-3.5 h-3.5 text-inverse-on-surface/80 hidden sm:block"
              aria-hidden="true"
            />
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="w-3 h-3 text-amber-accent fill-amber-accent"
                />
              ))}
            </div>
            <span className="tabular-nums text-inverse-on-surface">
              {siteData.topBar.ratingText}
            </span>
          </div>

          <div className="flex items-center gap-3 md:gap-5 flex-wrap justify-end">
            {siteData.contact.phones.map((phone, idx) => (
              <a
                key={phone.id}
                href={phone.href}
                className={cn(
                  "items-center gap-1.5 text-inverse-on-surface/90 hover:text-inverse-primary transition-colors duration-150 tabular-nums whitespace-nowrap",
                  idx === 0
                    ? "inline-flex"
                    : idx === 1
                    ? "hidden sm:inline-flex"
                    : "hidden lg:inline-flex"
                )}
              >
                <Phone
                  className="w-3.5 h-3.5 text-inverse-on-surface/75"
                  aria-hidden="true"
                />
                <span>
                  {phone.area}: {phone.display}
                </span>
              </a>
            ))}

            <a
              href={siteData.topBar.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-whatsapp hover:bg-success text-white font-semibold px-3 py-1 rounded text-xs transition-all duration-150 active:scale-[0.97] whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{siteData.topBar.whatsappLabel}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          isScrolled
            ? "bg-surface-container-lowest/96 backdrop-blur-md border-outline-variant shadow-[0_8px_24px_rgba(24,28,32,0.09)]"
            : "bg-surface-container-lowest/98 backdrop-blur-sm border-outline-variant shadow-[0_1px_2px_rgba(24,28,32,0.04)]"
        )}
      >
        <div
          className={cn(
            "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300",
            isScrolled ? "h-[72px]" : "h-20"
          )}
        >
          <Link
            href="/"
            onClick={handleNavClick}
            className="flex items-center shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-transform duration-200 hover:opacity-90"
            aria-label={siteData.company.name}
          >
            <Image
              src={siteData.company.logo.src}
              alt={siteData.company.logo.alt}
              width={160}
              height={88}
              priority
              className={cn(
                "w-auto object-contain transition-all duration-300",
                isScrolled ? "h-12 sm:h-14" : "h-14 sm:h-16"
              )}
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {siteData.navigation.items.map((item) => {
              const isActive = isActiveRoute(item.href);

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.href}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="inline-flex items-center">
                      <Link
                        href={item.href}
                        onClick={handleNavClick}
                        className={cn(
                          "group relative inline-flex items-center gap-1 pl-3 pr-1 py-2 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap",
                          isActive
                            ? "text-primary"
                            : "text-on-surface hover:text-primary"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <motion.span
                            layoutId="nav-active-underline"
                            transition={{ duration: 0.28, ease: PREMIUM_EASE }}
                            className="absolute left-3 right-0 bottom-0.5 h-[2px] rounded-full bg-brand-red"
                            aria-hidden="true"
                          />
                        ) : (
                          <span
                            className="absolute left-3 right-0 bottom-0.5 h-[2px] rounded-full bg-brand-red/70 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        aria-expanded={dropdownOpen}
                        aria-haspopup="menu"
                        aria-label={siteData.navigation.allServicesLabel}
                        className={cn(
                          "p-1.5 rounded transition-colors cursor-pointer",
                          isActive
                            ? "text-primary"
                            : "text-on-surface hover:text-primary"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            dropdownOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          role="menu"
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: PREMIUM_EASE }}
                          className="absolute left-0 top-full pt-2 w-72 z-50 origin-top-left"
                        >
                          <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-xl py-2 overflow-hidden">
                            <Link
                              href={item.href}
                              role="menuitem"
                              onClick={handleNavClick}
                              className="block px-4 py-2 text-sm font-semibold text-primary hover:bg-surface-container-low border-b border-outline-variant/60 transition-colors duration-150"
                            >
                              {siteData.navigation.allServicesLabel}
                            </Link>
                            {siteData.servicesSection.items.map((service) => {
                              const serviceActive =
                                pathname === `/services/${service.slug}`;
                              return (
                                <Link
                                  key={service.id}
                                  href={`/services/${service.slug}`}
                                  role="menuitem"
                                  onClick={handleNavClick}
                                  className={cn(
                                    "group/item flex items-center justify-between px-4 py-2 text-sm transition-colors duration-150",
                                    serviceActive
                                      ? "bg-red-50 text-primary font-semibold"
                                      : "text-on-surface hover:bg-surface-container-low hover:text-primary"
                                  )}
                                >
                                  <span>{service.title}</span>
                                  <ArrowRight
                                    className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-150 text-brand-red"
                                    aria-hidden="true"
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className={cn(
                    "group relative px-3 py-2 text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap",
                    isActive
                      ? "text-primary"
                      : "text-on-surface hover:text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: PREMIUM_EASE }}
                      className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-brand-red"
                      aria-hidden="true"
                    />
                  ) : (
                    <span
                      className="absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-brand-red/70 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href={siteData.navigation.cta.href}
              onClick={handleNavClick}
              className="cta-shine group hidden sm:inline-flex items-center gap-2 bg-brand-red hover:bg-primary text-on-primary text-sm font-semibold px-5 py-2.5 rounded-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] whitespace-nowrap shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>{siteData.navigation.cta.label}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={
                mobileOpen
                  ? siteData.navigation.mobileMenuCloseLabel
                  : siteData.navigation.mobileMenuOpenLabel
              }
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-outline-variant text-on-surface hover:border-primary hover:text-primary transition-all duration-150 active:scale-95 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Animated Mobile Navigation Panel */}
        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.div
              id="mobile-navigation-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: PREMIUM_EASE }}
              className="lg:hidden bg-surface-container-lowest border-t border-outline-variant shadow-lg overflow-hidden"
            >
              <nav
                aria-label="Mobile navigation"
                className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
              >
                {siteData.navigation.items.map((item, idx) => {
                  const isActive = isActiveRoute(item.href);

                  if (item.hasDropdown) {
                    return (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.2,
                          delay: idx * 0.03,
                          ease: PREMIUM_EASE,
                        }}
                        className="flex flex-col border-b border-outline-variant/40"
                      >
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={handleNavClick}
                            className={cn(
                              "flex-1 py-2.5 text-[15px] font-semibold transition-colors",
                              isActive
                                ? "text-primary"
                                : "text-on-surface hover:text-primary"
                            )}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen((prev) => !prev)
                            }
                            aria-expanded={mobileServicesOpen}
                            aria-label={siteData.navigation.allServicesLabel}
                            className="p-2 text-on-surface-variant hover:text-primary cursor-pointer"
                          >
                            <ChevronDown
                              className={cn(
                                "w-4 h-4 transition-transform duration-200",
                                mobileServicesOpen && "rotate-180"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                        <AnimatePresence initial={false}>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2, ease: PREMIUM_EASE }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 pb-2 flex flex-col gap-1 border-l-2 border-brand-red/30 ml-1">
                                {siteData.servicesSection.items.map((service) => (
                                  <Link
                                    key={service.id}
                                    href={`/services/${service.slug}`}
                                    onClick={handleNavClick}
                                    className={cn(
                                      "py-1.5 text-sm transition-colors",
                                      pathname === `/services/${service.slug}`
                                        ? "text-primary font-semibold"
                                        : "text-on-surface-variant hover:text-primary"
                                    )}
                                  >
                                    {service.title}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: idx * 0.03,
                        ease: PREMIUM_EASE,
                      }}
                      className="border-b border-outline-variant/40 last:border-b-0"
                    >
                      <Link
                        href={item.href}
                        onClick={handleNavClick}
                        className={cn(
                          "block py-2.5 text-[15px] font-semibold transition-colors",
                          isActive
                            ? "text-primary"
                            : "text-on-surface hover:text-primary"
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="pt-4 mt-2 border-t border-outline-variant flex flex-col gap-2.5">
                  <Link
                    href={siteData.navigation.cta.href}
                    onClick={handleNavClick}
                    className="group inline-flex items-center justify-center gap-2 bg-brand-red hover:bg-primary text-on-primary text-sm font-semibold px-5 py-3 rounded-md transition-all duration-150 active:scale-[0.98]"
                  >
                    <span>{siteData.navigation.cta.label}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href={siteData.contact.phones[0].href}
                      className="inline-flex items-center justify-center gap-2 border border-outline-variant text-on-surface text-sm font-semibold px-4 py-2.5 rounded-md tabular-nums"
                    >
                      <Phone
                        className="w-4 h-4 text-primary"
                        aria-hidden="true"
                      />
                      <span>{siteData.contact.phones[0].display}</span>
                    </a>
                    <a
                      href={siteData.topBar.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-whatsapp text-white text-sm font-semibold px-4 py-2.5 rounded-md"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{siteData.topBar.whatsappLabel}</span>
                    </a>
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
        <ScrollProgress />
      </header>
    </>
  );
}
