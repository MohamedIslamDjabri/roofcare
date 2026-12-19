import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import QuoteCTA from "./components/QuoteCTA";
import { siteData } from "@/Constants/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services showViewAll />
      <About
        primaryCtaOverride={{
          label: siteData.pages.homeAboutCtaLabel,
          href: "/about",
        }}
      />
      <Gallery featuredOnly showFilters={false} />
      <Testimonials />
      <QuoteCTA />
    </>
  );
}
