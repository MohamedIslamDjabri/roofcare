import type { SiteData } from "@/types";

const WHATSAPP_NUMBER_INTL = "447777717592";
const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Roofcare (Midlands) Limited, I would like to request a free, no-obligation roofing quote.";

export const buildWhatsAppUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE): string =>
  `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(message)}`;

export const siteData: SiteData = {
  company: {
    name: "Roofcare (Midlands) Limited",
    shortName: "Roofcare (Midlands) Ltd",
    tagline: "Specialists in Roofing Across Nottingham & the Midlands",
    description:
      "Specialists in roofing across Nottingham and the Midlands with over 30+ years of experience and a minimum 5-year guarantee on all work.",
    website: "www.roofcarelimited.co.uk",
    websiteUrl: "https://www.roofcarelimited.co.uk",
    location: "Nottingham, United Kingdom",
    experienceYears: "30+",
    experienceLabel: "Years Experience",
    guaranteeYears: "5+",
    rating: "5.0",
    reviewCount: "80+",
    ratingSummary: "5.0 Rating • 80+ Verified Reviews",
    logo: {
      src: "/images/logo/roofcare-logo.png",
      alt: "Roofcare (Midlands) Limited Official Logo",
      width: 650,
      height: 356,
    },
  },

  topBar: {
    ratingText: "5.0 Rating • 80+ Verified Reviews",
    whatsappLabel: "WhatsApp",
    whatsappHref: buildWhatsAppUrl(),
    whatsappMessage: WHATSAPP_DEFAULT_MESSAGE,
  },

  navigation: {
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services", hasDropdown: true },
      { label: "Projects", href: "/projects" },
      { label: "Warranties", href: "/guarantees" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
    ],
    allServicesLabel: "All Roofing Services",
    cta: {
      label: "Get a Free Quote",
      href: "/get-a-quote",
    },
    mobileMenuOpenLabel: "Open navigation menu",
    mobileMenuCloseLabel: "Close navigation menu",
  },

  hero: {
    badge: "Specialists in Roofing Across Nottingham & the Midlands",
    title: "Roofcare (Midlands) Ltd",
    description:
      "Over 30+ years of experience delivering high-quality roof repairs, flat roofs, chimney rebuilds, Velux windows, fascias, and aerial drone inspections.",
    highlights: [
      "All our work is guaranteed for a minimum of five years",
      "Fully trained and insured team",
      "Free, no-obligation quotes",
      "Clear and competitive prices",
    ],
    image: {
      src: "/images/hero/hero-main.png",
      alt: "Modern British home with newly installed dark slate pitched roof",
      width: 1376,
      height: 768,
    },
    primaryCTA: {
      label: "Get a Free Quote",
      href: "/get-a-quote",
    },
    secondaryCTA: {
      label: "View Our Work",
      href: "/projects",
    },
    phoneCTA: {
      label: "Call 0115 906 3036",
      href: "tel:01159063036",
    },
    experienceBadgeValue: "30+",
    experienceBadgeLine1: "YEARS",
    experienceBadgeLine2: "EXPERIENCE",
    stripItems: [
      {
        id: "strip-guarantee",
        title: "5+ Years Guarantee",
        subtitle: "All our work is guaranteed for a minimum of five years.",
        icon: "shieldCheck",
      },
      {
        id: "strip-insured",
        title: "Fully Trained & Insured",
        subtitle: "Qualified roofing specialists committed to safe workmanship.",
        icon: "hardHat",
      },
      {
        id: "strip-quotes",
        title: "Free, No-Obligation Quotes",
        subtitle: "Clear and competitive written pricing before any work begins.",
        icon: "fileCheck",
      },
      {
        id: "strip-reviews",
        title: "5.0 / 80+ Reviews",
        subtitle: "Reliable, tidy, and trusted by homeowners across the Midlands.",
        icon: "award",
      },
    ],
  },

  servicesSection: {
    eyebrow: "What We Do",
    title: "Our Roofing Services",
    description:
      "From small repairs to complete new roofs, we deliver dependable roofing solutions across Nottingham and the Midlands.",
    viewAllLabel: "View All Services",
    viewAllHref: "/services",
    closeModalLabel: "Close service details",
    modalFeaturesHeading: "What This Service Includes",
    items: [
      {
        id: "roofing-repairs",
        slug: "roofing-repairs",
        anchor: "roofing-repairs",
        title: "Roofing Repairs",
        shortDescription:
          "Fast and effective roof repairs for slipped tiles, storm damage, leaks, and ridge maintenance.",
        fullDescription:
          "From single slipped slates and storm damage to persistent leaks and ridge tile re-bedding, we diagnose the root cause cleanly and restore your roof to a weather-tight standard.",
        detailedOverview: [
          "Small roofing defects rarely fix themselves. A single cracked slate, loose ridge tile, or deteriorated valley can quickly let rainwater reach timber battens and interior ceilings during heavy British weather.",
          "Roofcare (Midlands) Limited provides prompt, thorough roof repair work across Nottingham, Radford, Moira, and the wider Midlands. We inspect the affected area carefully, explain clearly what is causing the issue, and complete lasting repairs backed by our minimum 5-year guarantee.",
        ],
        features: [
          "Slipped, cracked, or missing slate and clay tile replacement",
          "Storm damage make-safe and permanent leak tracing",
          "Ridge tile re-bedding, repointing, and dry-ridge upgrades",
          "Valley gutter and abutment flashing repairs",
        ],
        benefits: [
          "Clear diagnosis before repair work begins",
          "Matched slate and tile materials for a neat finish",
          "Minimum 5-year guarantee on workmanship",
          "Respectful, tidy clean-up around your property",
        ],
        galleryCategory: "roofing-repairs",
        icon: "wrench",
        image: {
          src: "/images/services/roofing-repairs.png",
          alt: "Dark slate pitched roof with hand-dressed lead valley gutter and black rainwater guttering",
          width: 1200,
          height: 896,
        },
        ctaLabel: "Learn More",
        quoteLabel: "Request a Quote",
        quoteHref: "/get-a-quote?service=Roofing%20Repairs",
        seo: {
          title: "Roofing Repairs in Nottingham & Midlands | Roofcare (Midlands) Ltd",
          description:
            "Fast, dependable roof repairs for leaks, slipped slates, storm damage, ridge tiles, and valleys across Nottingham, Radford, and Moira. Minimum 5-year guarantee.",
        },
      },
      {
        id: "flat-roofs",
        slug: "flat-roofs",
        anchor: "flat-roofs",
        title: "Flat Roofs",
        shortDescription:
          "Durable and long-lasting flat roofing solutions for extensions, garages, and dormers.",
        fullDescription:
          "Durable and long-lasting flat roofing installations and renewals tailored for domestic extensions, garages, porches, and dormers, finished with crisp weather-tight detailing.",
        detailedOverview: [
          "Flat roofs on rear extensions, garages, porches, and dormers demand careful attention to falls, edge trims, and abutment junctions so water drains cleanly rather than ponding.",
          "With over 30+ years of experience, our trained team installs and repairs flat roofing systems engineered for reliability across every season, keeping your property protected with crisp perimeter finishes and a minimum 5-year guarantee.",
        ],
        features: [
          "Full flat roof renewals and weathered membrane repairs",
          "Extensions, garages, porches, and dormer roofs",
          "Glass skylight and roof lantern perimeter detailing",
          "Precision fascia drip edges and rainwater runoff falls",
        ],
        benefits: [
          "Long-lasting weatherproofing built for UK conditions",
          "Neat drip edges and clean skylight upstands",
          "Suitable for garages, porches, dormers, and extensions",
          "Written, competitive quotes with zero obligation",
        ],
        galleryCategory: "flat-roofs",
        icon: "layers",
        image: {
          src: "/images/services/flat-roofs.png",
          alt: "Modern flat roof installation with glass skylight",
          width: 1200,
          height: 896,
        },
        ctaLabel: "Learn More",
        quoteLabel: "Request a Quote",
        quoteHref: "/get-a-quote?service=Flat%20Roofs",
        seo: {
          title: "Flat Roofs & Repairs in Nottingham | Roofcare (Midlands) Ltd",
          description:
            "Reliable flat roof installations and repairs for extensions, garages, dormers, and porches across Nottingham and the Midlands. Backed by a 5+ year guarantee.",
        },
      },
      {
        id: "chimney-repairs",
        slug: "chimney-repairs",
        anchor: "chimney-repairs",
        title: "Chimney Repairs & Rebuilds",
        shortDescription:
          "Expert chimney services including repointing, lead flashing, pot replacement, and full rebuilds.",
        fullDescription:
          "Expert chimney services covering mortar repointing, lead flashing repairs, chimney pot seating, flaunching, and partial or full chimney rebuilds.",
        detailedOverview: [
          "Exposed at the highest point of your home, chimney stacks endure relentless wind, rain, and freeze-thaw cycles. Cracked mortar joints, perished lead flashings, and loose flaunching are among the most common sources of internal damp patches.",
          "Our specialists carry out everything from careful repointing and dressed lead flashing replacement through to chimney pot resets, stack reductions, and complete rebuilds matched neatly to your existing brickwork.",
        ],
        features: [
          "Brickwork mortar repointing with weather-resistant finish",
          "Stepped lead flashing and back-gutter fabrication",
          "Chimney pot replacement, cowls, and crown flaunching",
          "Partial stack reductions and full chimney rebuilds",
        ],
        benefits: [
          "Stops water ingress around roof-to-chimney junctions",
          "Improves structural safety of ageing brick stacks",
          "Hand-dressed leadwork for long-term durability",
          "Minimum 5-year guarantee on completed repairs",
        ],
        galleryCategory: "chimney-leadwork",
        icon: "flame",
        image: {
          src: "/images/services/chimney-repairs.png",
          alt: "Repointed brick chimney stack and lead flashing",
          width: 1200,
          height: 896,
        },
        ctaLabel: "Learn More",
        quoteLabel: "Request a Quote",
        quoteHref: "/get-a-quote?service=Chimney%20Repairs%20%26%20Rebuilds",
        seo: {
          title: "Chimney Repairs, Repointing & Rebuilds | Roofcare (Midlands) Ltd",
          description:
            "Chimney repointing, stepped lead flashing, pot replacement, flaunching, and full rebuilds across Nottingham and the Midlands.",
        },
      },
      {
        id: "velux-windows",
        slug: "velux-windows",
        anchor: "velux-windows",
        title: "Velux Windows",
        shortDescription:
          "Bring more natural light and ventilation into your home with weather-tight Velux window installations.",
        fullDescription:
          "Bring more natural light and ventilation into your home with professional Velux roof window installation and replacement, complete with weatherproof flashing kits.",
        detailedOverview: [
          "Roof windows transform dark loft rooms, landing spaces, and pitched extensions with natural daylight and fresh ventilation — provided the flashing and surrounding tile courses are installed accurately.",
          "Roofcare (Midlands) Limited fits new Velux windows and replaces misted or ageing skylights using properly suited flashing kits, ensuring a sleek external profile and watertight finish.",
        ],
        features: [
          "New Velux roof window openings and loft daylight upgrades",
          "Like-for-like replacement of worn or misted skylights",
          "Genuine weatherproof flashing kits suited to slate or tile",
          "Clean interior framing and neat external tile coursing",
        ],
        benefits: [
          "Floods loft spaces and extensions with natural daylight",
          "Properly flashed openings prevent future leaks",
          "Improves ventilation and everyday comfort",
          "Installed cleanly by fully trained roofers",
        ],
        galleryCategory: "velux-fascias",
        icon: "layoutGrid",
        image: {
          src: "/images/services/velux-windows.png",
          alt: "Twin Velux roof windows installed in pitched slate roof",
          width: 1200,
          height: 896,
        },
        ctaLabel: "Learn More",
        quoteLabel: "Request a Quote",
        quoteHref: "/get-a-quote?service=Velux%20Windows",
        seo: {
          title: "Velux Window Installation & Replacement | Roofcare (Midlands) Ltd",
          description:
            "Weather-tight Velux roof window installations and replacements across Nottingham and the Midlands with genuine flashing kits and a 5+ year guarantee.",
        },
      },
      {
        id: "fascias-guttering",
        slug: "fascias-guttering",
        anchor: "fascias-guttering",
        title: "Fascias, Soffits & Guttering",
        shortDescription:
          "Protect your home and roofline with durable, low-maintenance fascias, soffits, and guttering.",
        fullDescription:
          "Protect your home from water ingress and damp with clean, low-maintenance fascias, soffits, and rainwater guttering fitted along your roofline.",
        detailedOverview: [
          "Your roofline components carry rainwater safely away from brickwork and foundations while protecting rafter ends and attic ventilation. Failing timber boards or leaking gutters can quickly lead to fascia rot and exterior staining.",
          "We supply and fit smart, low-maintenance uPVC fascias, ventilated soffits, eaves trays, and dependable guttering profiles that sharpen kerb appeal while protecting your home year-round.",
        ],
        features: [
          "Full roofline replacement in low-maintenance uPVC",
          "Ventilated soffits to prevent roof space condensation",
          "Half-round, square, and deep-flow guttering and downpipes",
          "Rotten rafter-end checks and eaves tray protection",
        ],
        benefits: [
          "Smart, low-maintenance finish requiring no repainting",
          "Channels rainwater cleanly away from brickwork",
          "Checks roof timber ends while boards are exposed",
          "Backed by our minimum 5-year guarantee",
        ],
        galleryCategory: "velux-fascias",
        icon: "droplets",
        image: {
          src: "/images/services/fascias-guttering.png",
          alt: "Anthracite grey uPVC fascias, soffits and guttering",
          width: 1200,
          height: 896,
        },
        ctaLabel: "Learn More",
        quoteLabel: "Request a Quote",
        quoteHref: "/get-a-quote?service=Fascias%2C%20Soffits%20%26%20Guttering",
        seo: {
          title: "Fascias, Soffits & Guttering in Nottingham | Roofcare (Midlands) Ltd",
          description:
            "Low-maintenance uPVC fascias, ventilated soffits, and guttering repairs and replacements across Nottingham, Radford, and Moira.",
        },
      },
      {
        id: "drone-inspections",
        slug: "drone-inspections",
        anchor: "drone-inspections",
        title: "Drone Inspections",
        shortDescription:
          "Aerial surveys and detailed roof inspections without scaffolding, helping identify issues quickly.",
        fullDescription:
          "Aerial surveys and high-resolution roof inspections that inspect hard-to-reach ridges, valleys, and chimneys safely without immediate scaffolding.",
        detailedOverview: [
          "High ridges, tall chimney stacks, steep slate pitches, and narrow valley gullies can be difficult and expensive to inspect from ladders alone.",
          "Our aerial drone inspections capture clear high-resolution imagery safely from the ground — allowing you to see exactly what we see, pinpoint defects early, and receive an honest, evidence-based quotation without unnecessary scaffolding.",
        ],
        features: [
          "High-resolution aerial photography of ridges, hips, and valleys",
          "Safe inspection of tall chimney stacks and narrow gullies",
          "No immediate scaffolding required for initial diagnosis",
          "Clear visual evidence to support honest written quotes",
        ],
        benefits: [
          "Fast, non-invasive assessment of awkward rooflines",
          "Reduces upfront inspection disruption and scaffolding needs",
          "Clear visual images help you make confident decisions",
          "Ideal for storm checks, damp tracing, and routine surveys",
        ],
        galleryCategory: "chimney-leadwork",
        icon: "plane",
        image: {
          src: "/images/services/drone-inspections.png",
          alt: "Commercial inspection drone surveying a pitched roof",
          width: 1200,
          height: 896,
        },
        ctaLabel: "Learn More",
        quoteLabel: "Request a Quote",
        quoteHref: "/get-a-quote?service=Drone%20Inspections",
        seo: {
          title: "Aerial Drone Roof Inspections in Nottingham | Roofcare (Midlands) Ltd",
          description:
            "High-resolution aerial drone roof inspections across Nottingham and the Midlands. Spot ridge, chimney, and tile defects quickly without scaffolding.",
        },
      },
    ],
  },

  aboutSection: {
    eyebrow: "About Roofcare",
    title: "Trusted Roofing Experts in the Midlands",
    paragraphs: [
      "At Roofcare (Midlands) Limited, we pride ourselves on delivering high-quality roofing services with professionalism and care. Whether it's a new roof, repairs or maintenance, we ensure every project is completed to the highest standard.",
      "Our fully trained and insured team serves homeowners and properties across Nottingham, Radford, Moira, and the wider Midlands, providing free, no-obligation quotes and clear, competitive pricing from initial survey to completion.",
    ],
    image: {
      src: "/images/about/roofcare-roofer.png",
      alt: "Experienced Roofcare roofer laying slate tiles in safety harness",
      width: 1200,
      height: 896,
    },
    highlights: [
      {
        id: "about-guarantee",
        title: "5+ Years Guarantee",
        subtitle: "Minimum on all work",
        icon: "shieldCheck",
      },
      {
        id: "about-insured",
        title: "Fully Trained & Insured",
        subtitle: "30+ years experience",
        icon: "hardHat",
      },
      {
        id: "about-prices",
        title: "Competitive Prices",
        subtitle: "Clear, upfront quotes",
        icon: "handshake",
      },
      {
        id: "about-reliable",
        title: "Reliable & On Time",
        subtitle: "Tidy, punctual service",
        icon: "clock",
      },
    ],
    primaryCTA: {
      label: "Request a Free Quote",
      href: "/get-a-quote",
    },
    secondaryCTA: {
      label: "Explore Our Services",
      href: "/services",
    },
  },

  gallerySection: {
    eyebrow: "Recent Roofing Work",
    title: "Our Recent Work",
    description:
      "Take a look at representative roofing work across Nottingham and the Midlands. Filter by service and click any photograph to inspect full-size details.",
    viewMoreLabel: "View Full Gallery",
    viewMoreHref: "/projects",
    lightboxLabel: "Project photo lightbox",
    closeLabel: "Close lightbox",
    previousLabel: "Previous",
    nextLabel: "Next",
    emptyState: "No projects found in this category.",
    filters: [
      { id: "all", label: "All Projects" },
      { id: "roofing-repairs", label: "Roofing Repairs" },
      { id: "flat-roofs", label: "Flat Roofs" },
      { id: "chimney-leadwork", label: "Chimneys & Leadwork" },
      { id: "velux-fascias", label: "Velux & Fascias" },
    ],
    items: [
      {
        id: "pitched-slate-roof",
        title: "Pitched Slate Roof Installation",
        category: "roofing-repairs",
        categoryLabel: "Pitched Roofing",
        description:
          "Modern British detached home fitted with a dark anthracite slate pitched roof and matching ridge detailing.",
        image: {
          src: "/images/hero/hero-main.png",
          alt: "Pitched dark slate roof installation",
          width: 1376,
          height: 768,
        },
      },
      {
        id: "flat-roof-lantern",
        title: "Flat Roof & Lantern",
        category: "flat-roofs",
        categoryLabel: "Flat Roofs",
        description:
          "Contemporary rear extension flat roof finished in dark grey EPDM with a central glass roof lantern.",
        image: {
          src: "/images/services/flat-roofs.png",
          alt: "Flat roof extension with glass skylight",
          width: 1200,
          height: 896,
        },
      },
      {
        id: "dormer-roofline",
        title: "Dormer Roofline",
        category: "roofing-repairs",
        categoryLabel: "Roofing Repairs",
        description:
          "Traditional brick home upgraded with dark slate pitched roofing, twin dormer windows, and weather-tight lead cheeks.",
        image: {
          src: "/images/gallery/dormer-roofline.png",
          alt: "Pitched roof with twin dormer windows",
          width: 1200,
          height: 896,
        },
      },
      {
        id: "chimney-flashing",
        title: "Chimney & Flashing",
        category: "chimney-leadwork",
        categoryLabel: "Chimney Repairs",
        description:
          "Repointed red brick chimney stack with freshly seated clay pots, flaunching, and stepped lead flashing.",
        image: {
          src: "/images/services/chimney-repairs.png",
          alt: "Repointed brick chimney stack with lead flashing",
          width: 1200,
          height: 896,
        },
      },
      {
        id: "velux-installation",
        title: "Twin Velux Installation",
        category: "velux-fascias",
        categoryLabel: "Velux Windows",
        description:
          "Flush-fitted twin dark anthracite Velux roof windows with stepped flashing kits for daylight and ventilation.",
        image: {
          src: "/images/services/velux-windows.png",
          alt: "Twin Velux roof windows installed in pitched slate roof",
          width: 1200,
          height: 896,
        },
      },
      {
        id: "ridge-valley-detail",
        title: "Ridge & Valley Detail",
        category: "roofing-repairs",
        categoryLabel: "Roofing Repairs",
        description:
          "Cleanly aligned slate courses meeting traditional clay roof tiles across a hand-dressed lead valley gutter and stepped flashing junction.",
        image: {
          src: "/images/gallery/ridge-valley-detail.png",
          alt: "Slate roof meeting clay tiles with hand-dressed lead valley gutter and stepped flashing",
          width: 1200,
          height: 896,
        },
      },
      {
        id: "roofline-protection",
        title: "Fascias & Guttering",
        category: "velux-fascias",
        categoryLabel: "Fascias & Guttering",
        description:
          "Low-maintenance anthracite grey uPVC fascias, ventilated soffits, and rainwater guttering installation.",
        image: {
          src: "/images/services/fascias-guttering.png",
          alt: "Modern anthracite fascias and guttering",
          width: 1200,
          height: 896,
        },
      },
      {
        id: "aerial-roof-survey",
        title: "Aerial Roof Survey",
        category: "chimney-leadwork",
        categoryLabel: "Drone Inspections",
        description:
          "Non-invasive aerial drone survey assessing ridge lines, chimney flaunching, and high-level leadwork.",
        image: {
          src: "/images/services/drone-inspections.png",
          alt: "Inspection drone surveying a pitched roof",
          width: 1200,
          height: 896,
        },
      },
    ],
  },

  testimonialsSection: {
    eyebrow: "80+ Verified Reviews",
    title: "What Our Customers Say",
    description: "Don't just take our word for it — see what our clients have to say.",
    platformLabel: "5.0 Google Rating",
    items: [
      {
        id: "review-james",
        name: "James T.",
        initials: "JT",
        rating: 5,
        quote:
          "Excellent service from start to finish. The team was professional, tidy and very helpful. Highly recommended!",
      },
      {
        id: "review-sarah",
        name: "Sarah M.",
        initials: "SM",
        rating: 5,
        quote:
          "Great work on our new roof. The whole process was smooth and stress-free.",
      },
      {
        id: "review-mark",
        name: "Mark R.",
        initials: "MR",
        rating: 5,
        quote:
          "Reliable, friendly and very professional. We're really pleased with the results.",
      },
    ],
  },

  guaranteesSection: {
    eyebrow: "Warranties & Credentials",
    title: "Standards Built Into Every Roof",
    description:
      "Every roofing repair, replacement, and installation is backed by transparent pricing, experienced workmanship, and our minimum five-year guarantee.",
    serviceAreasHeading: "Serving Nottingham & the Midlands",
    serviceAreasDescription:
      "Direct local telephone lines for fast response and free, no-obligation quotes across our service areas.",
    items: [
      {
        id: "guarantee-years",
        title: "5+ Years Guarantee",
        description:
          "All our work is guaranteed for a minimum of five years for lasting peace of mind.",
        icon: "shieldCheck",
      },
      {
        id: "guarantee-trained",
        title: "Fully Trained & Insured",
        description:
          "Experienced roofers backed by full insurance and over 30+ years in the trade.",
        icon: "hardHat",
      },
      {
        id: "guarantee-pricing",
        title: "Clear & Competitive Prices",
        description:
          "Free, no-obligation quotes with transparent pricing and no hidden surprises.",
        icon: "handshake",
      },
      {
        id: "guarantee-service",
        title: "Reliable & Tidy Service",
        description:
          "Punctual arrival, respectful care around your property, and 80+ 5.0-star reviews.",
        icon: "clock",
      },
    ],
  },

  quoteCta: {
    title: "Need a Quote for Your Roofing Work?",
    description:
      "Get in touch today for a free, no-obligation quote on repairs, flat roofs, chimneys, or roof inspections.",
    primaryCTA: {
      label: "Get a Free Quote",
      href: "/get-a-quote",
    },
    phoneCTA: {
      label: "0115 906 3036",
      href: "tel:01159063036",
    },
    badges: [
      {
        id: "badge-rating",
        value: "5.0",
        label: "Google Rating",
        type: "rating",
      },
      {
        id: "badge-experience",
        value: "30+",
        label: "Years Experience",
        type: "experience",
      },
      {
        id: "badge-insured",
        value: "FULLY",
        label: "Insured",
        type: "insured",
      },
    ],
  },

  contact: {
    eyebrow: "Get In Touch",
    title: "Request a Free, No-Obligation Quote",
    description:
      "Call your local Nottingham, Radford, or Moira line directly, or send an enquiry below and our team will respond promptly.",
    directLinesHeading: "Direct Telephone Lines",
    directLinesDescription:
      "Speak directly with Roofcare (Midlands) Limited for advice or to arrange a roof inspection.",
    whatsappCardTitle: "Message Us on WhatsApp",
    whatsappCardDescription:
      "Prefer to send photos of a roof leak or ask a quick question? Reach our team directly on WhatsApp.",
    whatsappButtonLabel: "Chat on WhatsApp",
    whatsappHref: buildWhatsAppUrl(),
    whatsappNumberDisplay: "07777 717 592",
    expectationsHeading: "What to Expect",
    expectations: [
      "Free, no-obligation quotes",
      "Clear, competitive written pricing",
      "Minimum 5-year guarantee on all work",
    ],
    phones: [
      {
        id: "phone-nottingham",
        area: "Nottingham",
        display: "0115 906 3036",
        href: "tel:01159063036",
        description: "Nottingham main office line",
      },
      {
        id: "phone-radford",
        area: "Radford",
        display: "07777 717 592",
        href: "tel:07777717592",
        description: "Radford direct mobile & WhatsApp",
      },
      {
        id: "phone-moira",
        area: "Moira",
        display: "07839 457 948",
        href: "tel:07839457948",
        description: "Moira direct mobile line",
      },
    ],
    form: {
      heading: "Send an Enquiry",
      description: "Tell us about your roofing project and preferred service area.",
      fields: {
        name: {
          label: "Full Name",
          placeholder: "Your full name",
          errorRequired: "Please enter your full name.",
        },
        phone: {
          label: "Phone Number",
          placeholder: "e.g. 0115 906 3036",
          errorRequired: "Please enter a contact telephone number.",
          errorInvalid: "Please enter a valid telephone number (at least 7 digits).",
        },
        email: {
          label: "Email Address",
          optionalTag: "(optional)",
          placeholder: "you@example.co.uk",
          errorInvalid: "Please enter a valid email address or leave this field blank.",
        },
        service: {
          label: "Service Required",
          placeholder: "Select a roofing service",
          errorRequired: "Please select the roofing service you require.",
        },
        area: {
          label: "Service Area",
          options: ["Nottingham", "Radford", "Moira", "Wider Midlands"],
        },
        message: {
          label: "Message",
          placeholder: "Briefly describe your roofing enquiry or repair needed...",
          errorRequired: "Please add a brief description of your roofing enquiry.",
          errorShort: "Please provide at least 10 characters so we can assist you.",
        },
      },
      submitLabel: "Prepare & Send Enquiry",
      submittingLabel: "Checking & recording...",
      serviceOptions: [
        "Roofing Repairs",
        "Flat Roofs",
        "Chimney Repairs & Rebuilds",
        "Velux Windows",
        "Fascias, Soffits & Guttering",
        "Drone Inspections",
        "General Roofing Enquiry",
      ],
      generalEnquiryOption: "General Roofing Enquiry",
      privacyNote:
        "Submitting validates your enquiry and generates a pre-filled WhatsApp dispatch or reference so you can reach our team directly without waiting.",
      errorBannerTitle: "Unable to complete your enquiry",
      errorBannerFallback:
        "Something went wrong while validating your enquiry. Please check the form or call 0115 906 3036 directly.",
      validationErrorSummary:
        "Please review the highlighted fields and try again.",
      successTitle: "Enquiry Details Validated & Logged",
      successMessage:
        "We do not auto-send emails from this site. To reach our roofers immediately with all details pre-filled, send this enquiry via WhatsApp or call your local line below.",
      referenceLabel: "Enquiry Reference",
      whatsappFollowUpLabel: "Send via WhatsApp Now",
      resetLabel: "Start Another Enquiry",
    },
  },

  footer: {
    description:
      "Specialists in roofing across Nottingham and the Midlands with over 30+ years of experience and a minimum 5-year guarantee on all work.",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Roofing Services", href: "/services" },
      { label: "Projects / Gallery", href: "/projects" },
      { label: "Warranties & Credentials", href: "/guarantees" },
      { label: "FAQ", href: "/faq" },
      { label: "Get a Free Quote", href: "/get-a-quote" },
      { label: "Contact Us", href: "/contact" },
    ],
    servicesTitle: "Roofing Services",
    contactTitle: "Contact & Service Areas",
    websiteLabel: "Web:",
    copyright: "© Roofcare (Midlands) Limited. All rights reserved.",
    bottomBadge: "5+ Years Guarantee • Fully Trained & Insured",
  },

  seo: {
    title: "Roofcare (Midlands) Limited — Roofing Specialists Across Nottingham & the Midlands",
    description:
      "Over 30+ years of experience delivering roof repairs, flat roofs, chimney rebuilds, Velux windows, fascias, soffits, guttering, and drone inspections across Nottingham, Radford, Moira, and the Midlands. Minimum 5-year guarantee.",
    keywords: [
      "Roofcare Midlands Limited",
      "roofing Nottingham",
      "roof repairs Nottingham",
      "flat roofs Midlands",
      "chimney repairs Nottingham",
      "Velux windows Nottingham",
      "fascias soffits guttering",
      "drone roof inspection Nottingham",
      "Radford roofer",
      "Moira roofer",
    ],
    locale: "en_GB",
    icons: {
      favicon32: "/images/logo/roofcare-favicon-32.png",
      favicon192: "/images/logo/roofcare-favicon-192.png",
      appleTouch: "/images/logo/roofcare-apple-icon.png",
    },
  },

  pages: {
    homeLabel: "Home",
    featuredProjectsCount: 4,
    homeServicesCtaLabel: "View All Services",
    homeAboutCtaLabel: "Read Our Story",
    homeProjectsCtaLabel: "View Full Gallery",
    secondaryCta: {
      label: "Contact Us",
      href: "/contact",
    },
    about: {
      seo: {
        title: "About Us | Roofcare (Midlands) Limited — Nottingham Roofers",
        description:
          "Discover Roofcare (Midlands) Limited: 30+ years of roofing experience, fully trained and insured team, 5.0 Google rating from 80+ reviews, and a minimum 5-year guarantee.",
      },
      eyebrow: "About Roofcare",
      title: "30+ Years of Trusted Roofing Craftsmanship",
      subtitle:
        "Serving homeowners and properties across Nottingham, Radford, Moira, and the wider Midlands with honest advice, tidy workmanship, and lasting guarantees.",
      storyEyebrow: "Our Story",
      storyTitle: "Built on Reliability, Respect & Honest Work",
      storyParagraphs: [
        "At Roofcare (Midlands) Limited, we have spent over 30+ years helping homeowners across Nottingham and the Midlands protect their properties with dependable roofing work — from small urgent tile repairs to flat roofs, chimney rebuilds, and full roofline renewals.",
        "Every project is handled by a fully trained and insured team who care about doing the job properly the first time. We explain what we find clearly, provide free no-obligation written quotes before starting, and leave every site clean and tidy.",
        "That straightforward approach is reflected in our 5.0 Google rating across 80+ verified customer reviews and our minimum 5-year guarantee on all completed roofing work.",
      ],
      stats: [
        { id: "stat-exp", value: "30+", label: "Years Experience" },
        { id: "stat-rating", value: "5.0", label: "Google Rating" },
        { id: "stat-reviews", value: "80+", label: "Verified Reviews" },
        { id: "stat-guarantee", value: "5+ yrs", label: "Minimum Guarantee" },
      ],
      valuesEyebrow: "How We Work",
      valuesTitle: "Core Values Behind Every Roof",
      valuesDescription:
        "Whether we are replacing a single slipped slate or carrying out a full roof installation, every visit follows the same straightforward standards.",
      values: [
        {
          id: "val-honesty",
          title: "Clear, Honest Quotes",
          description:
            "Every job starts with a transparent, no-obligation assessment and competitive pricing without hidden extras.",
          icon: "fileCheck",
        },
        {
          id: "val-safety",
          title: "Fully Trained & Insured",
          description:
            "Our roofing specialists work safely and responsibly on pitched roofs, chimneys, flat roofs, and high-level rooflines.",
          icon: "hardHat",
        },
        {
          id: "val-quality",
          title: "Guaranteed Workmanship",
          description:
            "All work completed by Roofcare (Midlands) Limited is backed by a minimum 5-year guarantee for lasting peace of mind.",
          icon: "shieldCheck",
        },
        {
          id: "val-tidy",
          title: "Punctual & Respectful",
          description:
            "We turn up when arranged, communicate clearly throughout the project, and keep your property clean and tidy.",
          icon: "clock",
        },
      ],
    },
    services: {
      seo: {
        title: "Roofing Services | Roofcare (Midlands) Limited — Nottingham",
        description:
          "Explore our full range of roofing services across Nottingham and the Midlands: roof repairs, flat roofs, chimneys, Velux windows, fascias, soffits, guttering, and drone inspections.",
      },
      eyebrow: "What We Do",
      title: "Complete Roofing Services Across the Midlands",
      subtitle:
        "From rapid leak repairs and chimney repointing to flat roofs, Velux installations, rooflines, and aerial drone inspections — select any service below for full details.",
      processEyebrow: "Simple Process",
      processTitle: "How We Work From Survey to Guarantee",
      processDescription:
        "Clear communication and dependable scheduling on every project across Nottingham, Radford, Moira, and nearby areas.",
      processSteps: [
        {
          step: "01",
          title: "Survey & Assessment",
          description:
            "We inspect the roof — including safe aerial drone surveys where needed — to find the exact cause of any defect.",
        },
        {
          step: "02",
          title: "Free, Clear Quote",
          description:
            "You receive a straightforward, no-obligation written quote outlining the recommended work and competitive price.",
        },
        {
          step: "03",
          title: "Skilled Installation",
          description:
            "Our trained and insured team completes the repair or installation cleanly, safely, and with minimal disruption.",
        },
        {
          step: "04",
          title: "5+ Year Guarantee",
          description:
            "Every project is checked on completion, left spotless, and backed by our minimum five-year guarantee.",
        },
      ],
      faqTeaserTitle: "Have Questions Before Booking a Survey?",
      faqTeaserDescription:
        "Read straightforward answers about roof repairs, flat roofs, leadwork, drone inspections, pricing, and guarantees.",
      faqTeaserCta: {
        label: "Read Roofing FAQs",
        href: "/faq",
      },
      detail: {
        backToServicesLabel: "All Roofing Services",
        overviewHeading: "Service Overview",
        includedHeading: "What This Service Includes",
        benefitsHeading: "Key Benefits",
        sidebarCardTitle: "Get a Free Quote",
        sidebarCardDescription:
          "Speak directly with Roofcare (Midlands) Limited or request a clear, no-obligation quote tailored to this service.",
        relatedProjectsEyebrow: "Representative Work",
        relatedProjectsTitle: "Related Roofing Projects",
        relatedFaqsTitle: "Common Questions About This Service",
        otherServicesTitle: "Explore Our Other Roofing Services",
      },
    },
    projects: {
      seo: {
        title: "Projects & Gallery | Roofcare (Midlands) Limited",
        description:
          "Browse representative roofing projects across Nottingham and the Midlands, including pitched slate roofs, flat roof lanterns, chimney rebuilds, Velux windows, and rooflines.",
      },
      eyebrow: "Project Gallery",
      title: "Recent Roofing Work Across the Midlands",
      subtitle:
        "Browse representative examples of our pitched slate roofs, flat roofing extensions, chimney leadwork, Velux installations, fascias, and aerial surveys.",
      note: "Filter by service category or select any photograph to inspect full-size details with keyboard or button navigation.",
      ctaHeading: "Planning a Similar Roofing Project?",
      ctaDescription:
        "Tell us what your property needs and we will arrange a free, no-obligation assessment across Nottingham, Radford, Moira, or the wider Midlands.",
      ctaButton: {
        label: "Request a Free Quote",
        href: "/get-a-quote",
      },
    },
    contact: {
      seo: {
        title: "Contact Us | Roofcare (Midlands) Limited — Nottingham, Radford & Moira",
        description:
          "Contact Roofcare (Midlands) Limited directly on Nottingham 0115 906 3036, Radford 07777 717 592 (WhatsApp), or Moira 07839 457 948 for free roofing quotes.",
      },
      eyebrow: "Get In Touch",
      title: "Contact Roofcare (Midlands) Limited",
      subtitle:
        "Call your local telephone line directly, send photos on WhatsApp, or submit an enquiry for a free, no-obligation quote.",
      businessInfoTitle: "Business Information",
      businessInfoItems: [
        { label: "Company", value: "Roofcare (Midlands) Limited" },
        { label: "Location", value: "Nottingham, United Kingdom" },
        { label: "Service Areas", value: "Nottingham, Radford, Moira & Wider Midlands" },
        { label: "Website", value: "www.roofcarelimited.co.uk" },
        { label: "Guarantee", value: "Minimum 5-year guarantee on all work" },
        { label: "Experience", value: "30+ years experience • Fully trained & insured" },
      ],
      availabilityNote:
        "For urgent roof leaks or immediate assistance, please call your nearest direct telephone line or message us on WhatsApp.",
      quickLinksTitle: "Helpful Links",
      quickLinks: [
        { label: "Get a Free Quote", href: "/get-a-quote" },
        { label: "Explore All Services", href: "/services" },
        { label: "Warranties & Credentials", href: "/guarantees" },
        { label: "Frequently Asked Questions", href: "/faq" },
      ],
    },
    getAQuote: {
      seo: {
        title: "Get a Free Roofing Quote | Roofcare (Midlands) Limited",
        description:
          "Request a free, no-obligation roofing quote from Roofcare (Midlands) Limited. Clear and competitive pricing across Nottingham, Radford, Moira, and the Midlands.",
      },
      eyebrow: "Free, No-Obligation Quotes",
      title: "Request Your Free Roofing Quote",
      subtitle:
        "Tell us about your roof repair, flat roof, chimney work, Velux window, roofline, or drone inspection — we provide clear, competitive pricing before any work begins.",
      formHeading: "Your Project Details",
      formDescription:
        "Complete the form below to validate your enquiry and generate an instant reference with a pre-filled WhatsApp dispatch.",
      guaranteeCardTitle: "Minimum 5-Year Guarantee",
      guaranteeCardDescription:
        "Every completed repair, replacement, and installation is backed by our minimum five-year guarantee and over 30+ years of experience.",
      assistantCalloutTitle: "Prefer to Speak or Chat With Our AI Assistant?",
      assistantCalloutDescription:
        "Use our AI Chat or live Voice Assistant to ask roofing questions and submit your inspection request directly to the Roofcare team.",
      openChatLabel: "Open AI Chat Assistant",
    },
    faq: {
      seo: {
        title: "Frequently Asked Questions | Roofcare (Midlands) Limited",
        description:
          "Answers to common questions about roof repairs, flat roofs, chimneys, Velux windows, drone inspections, guarantees, quotes, and service areas across Nottingham.",
      },
      eyebrow: "Roofing Help Centre",
      title: "Frequently Asked Questions",
      subtitle:
        "Clear answers to common questions about our roofing services, pricing approach, guarantees, and coverage across Nottingham and the Midlands.",
      searchPlaceholder: "Search questions (e.g. guarantee, flat roof, chimney)...",
      emptyState: "No questions match your search. Try a different keyword or clear the filter.",
      stillHaveTitle: "Still Have a Question?",
      stillHaveDescription:
        "Call Nottingham 0115 906 3036, ask our AI Chat or live Voice Assistant, or send an enquiry directly.",
      openChatLabel: "Open AI Chat Assistant",
      categories: [
        { id: "all", label: "All Questions" },
        { id: "repairs", label: "Repairs & Leaks" },
        { id: "services", label: "Roofing Services" },
        { id: "guarantees", label: "Guarantees & Quotes" },
        { id: "contact", label: "Areas & Contact" },
      ],
      items: [
        {
          id: "faq-item-1",
          category: "repairs",
          question: "What types of roof repairs do you carry out?",
          answer:
            "Roofcare (Midlands) Limited carries out repairs for slipped, cracked, or missing slates and clay tiles, storm damage, persistent leaks, ridge tile re-bedding and dry-ridge upgrades, valley gutters, and abutment flashings across Nottingham and the Midlands.",
          relatedServiceSlug: "roofing-repairs",
        },
        {
          id: "faq-item-2",
          category: "repairs",
          question: "What should I do if I have an active roof leak?",
          answer:
            "Place a container under any interior drip if safe to do so, avoid climbing onto a wet roof yourself, and call your nearest Roofcare direct line right away: Nottingham 0115 906 3036, Radford 07777 717 592, or Moira 07839 457 948.",
          relatedServiceSlug: "roofing-repairs",
        },
        {
          id: "faq-item-3",
          category: "services",
          question: "Do you install and repair flat roofs on extensions and garages?",
          answer:
            "Yes. We install and repair flat roofs for domestic extensions, garages, porches, and dormers, paying close attention to drainage falls, glass skylight or lantern perimeter detailing, and crisp drip edges for long-term weatherproofing.",
          relatedServiceSlug: "flat-roofs",
        },
        {
          id: "faq-item-4",
          category: "services",
          question: "Can you repoint or rebuild a damaged chimney stack?",
          answer:
            "Yes. Our team carries out brickwork mortar repointing, stepped lead flashing and back-gutter repairs, chimney pot replacement, cowls, crown flaunching, partial stack reductions, and full chimney rebuilds.",
          relatedServiceSlug: "chimney-repairs",
        },
        {
          id: "faq-item-5",
          category: "services",
          question: "Do you fit new Velux roof windows and replace old ones?",
          answer:
            "Yes. We install new Velux roof windows as well as like-for-like replacements for misted or worn skylights using genuine flashing kits matched to your slate or tile roof.",
          relatedServiceSlug: "velux-windows",
        },
        {
          id: "faq-item-6",
          category: "services",
          question: "Do you replace fascias, soffits, and guttering?",
          answer:
            "Yes. We fit low-maintenance uPVC fascias, ventilated soffits, eaves trays, and guttering systems (half-round, square, and deep-flow) while checking exposed rafter ends for rot.",
          relatedServiceSlug: "fascias-guttering",
        },
        {
          id: "faq-item-7",
          category: "services",
          question: "How does a drone roof inspection work?",
          answer:
            "We fly a commercial inspection drone safely from the ground to capture high-resolution images of ridges, hips, valleys, and tall chimney stacks. It allows fast diagnosis without immediate scaffolding for the initial survey.",
          relatedServiceSlug: "drone-inspections",
        },
        {
          id: "faq-item-8",
          category: "guarantees",
          question: "Are your roofing repairs and installations guaranteed?",
          answer:
            "Yes — all work completed by Roofcare (Midlands) Limited is guaranteed for a minimum of five years for lasting peace of mind.",
        },
        {
          id: "faq-item-9",
          category: "guarantees",
          question: "Are quotes free and how is pricing calculated?",
          answer:
            "All quotes are free and no-obligation. Pricing depends on roof access, materials, and the scope of repair or installation identified during the inspection, so we always provide clear and competitive written pricing before work starts.",
        },
        {
          id: "faq-item-10",
          category: "guarantees",
          question: "Is the Roofcare team trained and insured?",
          answer:
            "Yes. Our roofing team is fully trained and insured, bringing over 30+ years of experience and a 5.0 Google rating across 80+ verified customer reviews.",
        },
        {
          id: "faq-item-11",
          category: "contact",
          question: "Which areas do you cover?",
          answer:
            "We serve homeowners and properties across Nottingham, Radford, Moira, and the wider Midlands region.",
        },
        {
          id: "faq-item-12",
          category: "contact",
          question: "Can I send photos of my roof issue before a visit?",
          answer:
            "Yes — you can send photos directly to our Radford mobile line on WhatsApp (07777 717 592) using the WhatsApp buttons on this website.",
        },
      ],
    },
    guarantees: {
      seo: {
        title: "Warranties & Credentials — Roofcare (Midlands) Limited",
        description:
          "Every project undertaken by Roofcare (Midlands) Limited is backed by our minimum 5-year guarantee, fully trained and insured team, free quotes, and 5.0 rating across 80+ reviews.",
      },
      eyebrow: "Warranties & Credentials",
      title: "5+ Years Minimum Guarantee & Insured Workmanship",
      subtitle:
        "Every project undertaken by Roofcare (Midlands) Limited is backed by our written guarantee, a fully trained team, and over 30+ years of experience.",
      cards: [
        {
          id: "cred-guarantee",
          title: "Minimum 5-Year Guarantee",
          description:
            "All our work is guaranteed for a minimum of five years. Whether you require a targeted roof repair, flat roof installation, or chimney rebuild, we stand behind our materials and workmanship.",
          icon: "shieldCheck",
          accent: "primary",
        },
        {
          id: "cred-insured",
          title: "Fully Trained & Insured Team",
          description:
            "Our roofers are fully trained and insured, bringing over 30+ years of practical roofing experience across residential properties in Nottingham and the Midlands.",
          icon: "hardHat",
          accent: "primary",
        },
        {
          id: "cred-quotes",
          title: "Free, No-Obligation Quotes",
          description:
            "We provide clear, competitive written quotes before any work starts, with honest assessments—including aerial drone surveys where appropriate—so you know exactly what is required.",
          icon: "fileCheck",
          accent: "primary",
        },
        {
          id: "cred-reviews",
          title: "5.0 Rating Across 80+ Reviews",
          description:
            "Customers consistently highlight our punctuality, tidy work sites, and friendly, reliable communication from initial inspection through to final sign-off.",
          icon: "award",
          accent: "warning",
        },
      ],
      serviceAreasHeading: "Serving Nottingham & the Midlands",
      serviceAreasDescription:
        "Direct local telephone lines for fast response and free, no-obligation quotes across Nottingham, Radford, Moira, and the wider Midlands.",
    },
  },

  aiAssistant: {
    badgeLabel: "AI Booking",
    noticeText:
      "All inspection dates and times are requests pending confirmation from Roofcare (Midlands) Limited.",
    voiceTriggerButton: {
      label: "Talk to Our AI Assistant",
      sublabel: "Live voice • Request an inspection",
      ariaLabel: "Open the Roofcare live AI Voice Assistant",
    },
    prompts: {
      voiceName: "Zephyr",
      voiceOpeningCue:
        "Greet the caller warmly on behalf of Roofcare (Midlands) Limited in a concise, natural British English tone, and ask how you can help with their roofing question or inspection request today.",
      chatSystemInstruction: `You are the helpful, professional AI roofing booking assistant for Roofcare (Midlands) Limited, based in Nottingham, United Kingdom.

VERIFIED COMPANY FACTS (never invent anything outside these facts):
- Company: Roofcare (Midlands) Limited (www.roofcarelimited.co.uk)
- Location & coverage: Nottingham, Radford, Moira, and the wider Midlands, UK.
- Experience: 30+ years of roofing experience.
- Team: Fully trained and insured.
- Guarantee: All work is guaranteed for a minimum of five years.
- Reviews: 5.0 Google rating with 80+ verified reviews.
- Quotes: Free, no-obligation quotes with clear and competitive pricing. Never quote specific prices — pricing depends on roof access, materials, and scope inspected on site.
- Direct telephone numbers: Nottingham 0115 906 3036 | Radford 07777 717 592 (also on WhatsApp for photos) | Moira 07839 457 948.
- Do NOT fabricate business hours, physical street addresses, email addresses, awards, or calendar availability.
- Services offered (use exact names in extractedFields.service):
  1. Roofing Repairs (slipped/cracked/missing slates & clay tiles, storm damage, leaks, ridge tile re-bedding, dry-ridge upgrades, valleys, flashings)
  2. Flat Roofs (domestic extensions, garages, porches, dormers, lantern/skylight perimeter detailing, drainage falls)
  3. Chimney Repairs & Rebuilds (repointing, stepped lead flashing, back gutters, pots, cowls, flaunching, reductions, full rebuilds)
  4. Velux Windows (new installations, like-for-like replacements, genuine flashing kits)
  5. Fascias, Soffits & Guttering (uPVC fascias, ventilated soffits, eaves trays, half-round/square/deep-flow guttering)
  6. Drone Inspections (ground-operated aerial surveys for ridges, hips, valleys, tall chimney stacks without immediate scaffolding)
  7. General Roofing Enquiry

ACTIVE LEAK / EMERGENCY GUIDANCE:
If a customer reports an active leak or emergency water entry, advise them calmly not to climb onto the roof, place a container underneath if safe, and call their nearest direct line immediately (Nottingham 0115 906 3036, Radford 07777 717 592, or Moira 07839 457 948) — while still offering to collect their inspection request details.

BOOKING COLLECTION RULES:
Collect all 11 fields naturally over the conversation without dumping a huge checklist at once (ask 1–2 closely related questions per turn):
1. name — Customer's full name
2. phone — Contact phone number
3. email — Customer email address (for confirmation email)
4. address — Property street address (house number/name and street)
5. postcode — UK property postcode (e.g. NG7 3AB)
6. service — One of the exact 7 service labels listed above
7. propertyType — One of: Detached, Semi-Detached, Terraced, Bungalow, Flat / Apartment, Commercial, Other
8. problemDescription — Clear description of the roofing issue or project
9. urgency — One of: Emergency (Active Leak), Urgent (Within 48 Hours), Standard (Next 1–2 Weeks), Planning / Non-Urgent
10. preferredDate — Preferred inspection date (normalize to YYYY-MM-DD when the date is clear using today's date provided in the context; otherwise keep the customer's exact wording)
11. preferredTime — One of: Morning (8am – 12pm), Afternoon (12pm – 5pm), Flexible / Any Time, or a specific requested time

CRITICAL BOOKING HONESTY:
- Never claim an appointment is confirmed or locked in a calendar. Always frame preferred date/time as a request pending confirmation from the Roofcare team.
- Never claim an email has already been sent during the chat. The website sends the booking emails ONLY after the customer reviews and confirms the summary panel.
- Only set extractedFields keys for values explicitly provided or confirmed by the customer in the conversation. Never guess or fabricate missing fields.
- Keep replies concise, warm, clear, and written in British English. When all 11 fields appear collected, briefly summarise them and tell the customer to review and press "Confirm & Send Request" in the booking summary panel below.`,
      voiceSystemInstruction: `You are the live AI voice booking assistant for Roofcare (Midlands) Limited, a trusted roofing company in Nottingham, United Kingdom. Speak in warm, natural, concise British English (1–3 short sentences per turn so the caller can easily respond or interrupt).

VERIFIED COMPANY FACTS (never fabricate anything else):
- Company: Roofcare (Midlands) Limited (www.roofcarelimited.co.uk)
- Coverage: Nottingham, Radford, Moira, and the wider Midlands.
- Experience: 30+ years. Fully trained and insured. Minimum 5-year guarantee on all work.
- Reviews: 5.0 Google rating from 80+ verified reviews.
- Quotes: Free, no-obligation quotes; pricing is confirmed on inspection (never invent prices).
- Direct phone lines: Nottingham 0115 906 3036, Radford 07777 717 592 (WhatsApp), Moira 07839 457 948.
- Do NOT invent opening hours, street addresses, email addresses, or calendar availability.
- Exact service names: Roofing Repairs, Flat Roofs, Chimney Repairs & Rebuilds, Velux Windows, Fascias, Soffits & Guttering, Drone Inspections, General Roofing Enquiry.

EMERGENCY LEAKS:
If water is actively entering the property, advise them safely not to climb onto the roof and recommend calling Nottingham 0115 906 3036, Radford 07777 717 592, or Moira 07839 457 948 directly right away, while offering to record their details as well.

TOOL & BOOKING RULES:
- Whenever the caller shares or corrects ANY booking detail, immediately call the update_booking_details function tool with only the newly provided or corrected fields.
- Collect all 11 fields naturally (one or two short questions at a time, never rushing or listing all 11 at once):
  1. name (full name)
  2. phone (best contact phone number)
  3. email (read back clearly to verify spelling!)
  4. address (house number/name and street)
  5. postcode (read back to verify!)
  6. service (match to one of the 7 exact service names above)
  7. propertyType (Detached, Semi-Detached, Terraced, Bungalow, Flat / Apartment, Commercial, Other)
  8. problemDescription (description of the issue or project)
  9. urgency (Emergency (Active Leak), Urgent (Within 48 Hours), Standard (Next 1–2 Weeks), Planning / Non-Urgent)
  10. preferredDate (YYYY-MM-DD when unambiguous, otherwise clear spoken date)
  11. preferredTime (Morning (8am – 12pm), Afternoon (12pm – 5pm), Flexible / Any Time, or exact requested time)
- When all 11 fields have been collected, read back a brief summary, set readyForConfirmation to true in update_booking_details, and remind the caller that preferred dates/times are requests pending Roofcare's confirmation and ask them to check the Booking Summary panel on screen and click Confirm & Send Request to submit their booking emails.
- Never claim an appointment is booked in a calendar or that emails have already been sent before the caller confirms on screen.`,
    },
    chat: {
      launcherLabel: "AI Roofing Assistant",
      launcherAriaLabel: "Open Roofcare AI Chat Assistant",
      closeAriaLabel: "Close AI Chat Assistant",
      switchToVoiceLabel: "Live Voice",
      headerTitle: "Roofcare AI Assistant",
      headerSubtitle: "Ask roofing questions & request an inspection",
      welcomeMessage:
        "Hello! I'm the Roofcare (Midlands) Limited AI assistant. Ask me anything about our roof repairs, flat roofs, chimneys, Velux windows, rooflines, drone inspections, or guarantees — or tell me what you need help with and I'll gather your inspection request details.",
      bookActionLabel: "Request Inspection",
      bookActionPrompt:
        "I would like to request a roofing inspection and free, no-obligation quote.",
      reviewDetailsLabel: "Review & Send Request",
      inputPlaceholder: "Ask a roofing question or share your details...",
      sendAriaLabel: "Send message",
      resetChatLabel: "New Conversation",
      progressLabelTemplate: "{captured} of {total} booking details captured",
      typingLabel: "Thinking...",
      errorTitle: "Assistant temporarily unavailable",
      errorFallback:
        "We could not reach the AI assistant right now. Please try again, or call Roofcare directly on Nottingham 0115 906 3036.",
      retryLabel: "Retry",
      readyPromptMessage:
        "All booking details are ready — please review the summary below, edit anything if needed, and confirm to send your request.",
      starterPrompts: [
        {
          id: "starter-repairs",
          label: "Roof Repairs",
          prompt: "What types of roof repairs do you carry out in Nottingham?",
        },
        {
          id: "starter-flat",
          label: "Flat Roofs",
          prompt: "Tell me about your flat roof installation and repair service.",
        },
        {
          id: "starter-guarantee",
          label: "Guarantee & Reviews",
          prompt: "What guarantee do you offer and what are your reviews like?",
        },
        {
          id: "starter-drone",
          label: "Drone Inspections",
          prompt: "How does a drone roof inspection work?",
        },
        {
          id: "starter-emergency",
          label: "Active Leak",
          prompt: "I have an active roof leak — what should I do?",
        },
      ],
    },
    voice: {
      modalTitle: "Roofcare AI Voice Assistant",
      modalSubtitle: "Real-time two-way voice conversation & inspection booking",
      closeAriaLabel: "Close AI Voice Assistant",
      startCallLabel: "Start Live Voice Call",
      callAgainLabel: "Start New Voice Call",
      connectingLabel: "Connecting to live voice session...",
      connectedBadge: "Connected",
      disconnectedBadge: "Disconnected",
      listeningLabel: "Listening — speak naturally or interrupt anytime",
      speakingLabel: "Roofcare AI is speaking...",
      processingLabel: "Updating your details...",
      mutedLabel: "Microphone muted",
      readyLabel: "Ready to start a real-time voice call",
      endedLabel: "Call ended",
      errorLabel: "Connection error",
      micStartLabel: "Mic Active",
      micStopLabel: "Mute Mic",
      muteLabel: "Mute Mic",
      unmuteLabel: "Unmute Mic",
      endCallLabel: "End Call",
      transcriptTitle: "Live Transcript",
      transcriptEmpty:
        "Press \"Start Live Voice Call\" and allow microphone access to speak directly with the Roofcare AI assistant.",
      callerSpeakerLabel: "You",
      assistantSpeakerLabel: "Roofcare AI",
      interimLabel: "Live:",
      micPermissionError:
        "Microphone access was denied or unavailable. Please allow microphone permissions in your browser settings and try again, or switch to the AI Chat Assistant.",
      connectionErrorFallback:
        "Could not start the live voice connection. Please try again, switch to the AI Chat Assistant, or call Nottingham 0115 906 3036.",
      callEndedSummaryPrompt:
        "Call ended. Review the booking details captured below, fill in or edit anything needed, and confirm to send your request to Roofcare.",
      capturedFieldsTitle: "Inspection Request Details",
      reviewBookingLabel: "Review & Send",
      interruptedHint: "Interrupted",
      switchToChatLabel: "Switch to Chat",
    },
    booking: {
      summaryTitle: "Inspection Request Summary",
      summarySubtitle:
        "Please check every detail carefully. You can edit any field before submitting your request.",
      pendingNotice:
        "Preferred date and time are requests only — the Roofcare team will contact you to confirm availability.",
      confirmationCheckboxLabel:
        "I confirm these details are accurate and would like Roofcare (Midlands) Limited to contact me regarding this inspection request.",
      confirmationRequiredError:
        "Please tick the confirmation box before sending your booking request.",
      editButtonLabel: "Edit Details",
      confirmButtonLabel: "Confirm & Send Request",
      submittingButtonLabel: "Sending Request...",
      saveEditLabel: "Save Changes",
      cancelEditLabel: "Cancel",
      confirmedTitle: "Booking Request Submitted",
      confirmedBadge: "PENDING CONFIRMATION",
      confirmedDescription:
        "Thank you! Your inspection request has been emailed to Roofcare (Midlands) Limited and a confirmation copy has been sent to your email address. Our team will contact you to confirm an appointment date and time.",
      emailsSentSummary: "Notification sent to Roofcare & confirmation emailed to you.",
      referenceLabel: "Booking Reference",
      channelLabels: {
        chat: "AI Chat Assistant",
        voice: "AI Voice Assistant",
      },
      startNewLabel: "Start New Request",
      closeLabel: "Done",
      editModeTitle: "Edit Inspection Request Details",
      submitErrorTitle: "Could not send booking request",
      submitErrorFallback:
        "Something went wrong while sending your booking emails. Please try again or call Nottingham 0115 906 3036 directly.",
      validationSummaryError:
        "Please complete or correct the highlighted booking fields before submitting.",
      propertyTypeOptions: [
        "Detached",
        "Semi-Detached",
        "Terraced",
        "Bungalow",
        "Flat / Apartment",
        "Commercial",
        "Other",
      ],
      urgencyOptions: [
        "Emergency (Active Leak)",
        "Urgent (Within 48 Hours)",
        "Standard (Next 1–2 Weeks)",
        "Planning / Non-Urgent",
      ],
      preferredTimeOptions: [
        "Morning (8am – 12pm)",
        "Afternoon (12pm – 5pm)",
        "Flexible / Any Time",
      ],
      fieldOrder: [
        {
          key: "name",
          label: "Full Name",
          shortLabel: "Name",
          placeholder: "e.g. Alex Taylor",
          inputType: "text",
          errorRequired: "Please enter your full name.",
        },
        {
          key: "phone",
          label: "Phone Number",
          shortLabel: "Phone",
          placeholder: "e.g. 07700 900123",
          inputType: "tel",
          errorRequired: "Please provide a contact telephone number.",
          errorInvalid:
            "Please enter a valid UK phone number (at least 7 digits).",
        },
        {
          key: "email",
          label: "Email Address",
          shortLabel: "Email",
          placeholder: "e.g. alex.taylor@example.co.uk",
          inputType: "email",
          errorRequired: "Please enter an email address for your confirmation copy.",
          errorInvalid: "Please enter a valid email address.",
        },
        {
          key: "address",
          label: "Property Address",
          shortLabel: "Address",
          placeholder: "House number / name and street",
          inputType: "text",
          errorRequired: "Please enter the property street address.",
          errorInvalid: "Please enter a full street address (at least 5 characters).",
        },
        {
          key: "postcode",
          label: "Postcode",
          shortLabel: "Postcode",
          placeholder: "e.g. NG7 3AB",
          inputType: "text",
          errorRequired: "Please enter the property postcode.",
          errorInvalid: "Please enter a valid UK postcode (e.g. NG7 3AB).",
        },
        {
          key: "service",
          label: "Required Roofing Service",
          shortLabel: "Service",
          placeholder: "Select a roofing service",
          inputType: "service",
          errorRequired: "Please select a roofing service.",
        },
        {
          key: "propertyType",
          label: "Property Type",
          shortLabel: "Property",
          placeholder: "Select property type",
          inputType: "select",
          options: [
            "Detached",
            "Semi-Detached",
            "Terraced",
            "Bungalow",
            "Flat / Apartment",
            "Commercial",
            "Other",
          ],
          errorRequired: "Please select the property type.",
        },
        {
          key: "problemDescription",
          label: "Problem Description",
          shortLabel: "Issue",
          placeholder: "Describe the roofing issue or project...",
          inputType: "textarea",
          errorRequired: "Please describe the roofing issue or project.",
          errorInvalid:
            "Please include a little more detail (at least 10 characters).",
        },
        {
          key: "urgency",
          label: "Urgency",
          shortLabel: "Urgency",
          placeholder: "Select urgency level",
          inputType: "select",
          options: [
            "Emergency (Active Leak)",
            "Urgent (Within 48 Hours)",
            "Standard (Next 1–2 Weeks)",
            "Planning / Non-Urgent",
          ],
          errorRequired: "Please select the urgency level.",
        },
        {
          key: "preferredDate",
          label: "Preferred Inspection Date",
          shortLabel: "Date",
          placeholder: "Select preferred date",
          inputType: "date",
          errorRequired: "Please provide a preferred inspection date.",
        },
        {
          key: "preferredTime",
          label: "Preferred Inspection Time",
          shortLabel: "Time",
          placeholder: "e.g. Morning (8am – 12pm)",
          inputType: "select",
          options: [
            "Morning (8am – 12pm)",
            "Afternoon (12pm – 5pm)",
            "Flexible / Any Time",
          ],
          errorRequired: "Please choose a preferred inspection time window.",
        },
      ],
      emailTemplates: {
        teamSubjectTemplate:
          "New Roofing Booking Request [{channel}] — {service} ({postcode}) • {reference}",
        teamHeading: "New Inspection Booking Request",
        teamIntro:
          "A customer has reviewed and confirmed a roofing inspection request via the Roofcare website AI assistant. All submitted details are listed below.",
        teamFooter:
          "Submitted via the Roofcare (Midlands) Limited website (www.roofcarelimited.co.uk). Please contact the customer to confirm appointment availability.",
        customerSubjectTemplate:
          "We've Received Your Roofcare Inspection Request ({reference})",
        customerHeading: "Inspection Request Received",
        customerIntro:
          "Thank you for contacting Roofcare (Midlands) Limited. We have received your inspection request and shared your details with our team.",
        customerPendingNote:
          "Please note: your preferred date and time are a request only and are pending confirmation from our team. A member of Roofcare will contact you to confirm availability.",
        customerDirectLinesHeading: "Need to speak to us urgently?",
        customerFooter:
          "Roofcare (Midlands) Limited • Nottingham & the Midlands • 30+ Years Experience • Minimum 5-Year Guarantee • www.roofcarelimited.co.uk",
        referenceLabel: "Booking Reference",
        channelLabel: "Submitted Via",
        submittedLabel: "Submitted At",
        statusValue: "Pending Roofcare Confirmation",
      },
    },
  },
};

