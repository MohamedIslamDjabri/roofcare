export type ServiceIconName =
  | "wrench"
  | "layers"
  | "flame"
  | "layoutGrid"
  | "droplets"
  | "plane";

export type GuaranteeIconName =
  | "shieldCheck"
  | "hardHat"
  | "handshake"
  | "clock"
  | "award"
  | "fileCheck";

export type FaqCategoryId =
  | "all"
  | "repairs"
  | "services"
  | "guarantees"
  | "contact";

export interface PageSeoMeta {
  title: string;
  description: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface FaqPageItem {
  id: string;
  category: Exclude<FaqCategoryId, "all">;
  question: string;
  answer: string;
  relatedServiceSlug?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: GuaranteeIconName;
}

export type GalleryCategoryId =
  | "all"
  | "roofing-repairs"
  | "flat-roofs"
  | "chimney-leadwork"
  | "velux-fascias";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface PhoneLine {
  id: string;
  area: string;
  display: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  anchor: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  detailedOverview: string[];
  features: string[];
  benefits: string[];
  galleryCategory: Exclude<GalleryCategoryId, "all">;
  icon: ServiceIconName;
  image: ImageAsset;
  ctaLabel: string;
  quoteLabel: string;
  quoteHref: string;
  seo: PageSeoMeta;
}

export interface TrustBadge {
  id: string;
  title: string;
  subtitle: string;
  icon: GuaranteeIconName;
}

export interface GalleryFilter {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategoryId, "all">;
  categoryLabel: string;
  description: string;
  image: ImageAsset;
}

export interface TestimonialItem {
  id: string;
  name: string;
  initials: string;
  rating: number;
  quote: string;
}

export interface GuaranteeDetail {
  id: string;
  title: string;
  description: string;
  icon: GuaranteeIconName;
}

export interface FooterColumn {
  title: string;
  links: CtaLink[];
}

export interface ContactFormCopy {
  heading: string;
  description: string;
  fields: {
    name: {
      label: string;
      placeholder: string;
      errorRequired: string;
    };
    phone: {
      label: string;
      placeholder: string;
      errorRequired: string;
      errorInvalid: string;
    };
    email: {
      label: string;
      optionalTag: string;
      placeholder: string;
      errorInvalid: string;
    };
    service: {
      label: string;
      placeholder: string;
      errorRequired: string;
    };
    area: {
      label: string;
      options: string[];
    };
    message: {
      label: string;
      placeholder: string;
      errorRequired: string;
      errorShort: string;
    };
  };
  submitLabel: string;
  submittingLabel: string;
  serviceOptions: string[];
  generalEnquiryOption: string;
  privacyNote: string;
  errorBannerTitle: string;
  errorBannerFallback: string;
  validationErrorSummary: string;
  successTitle: string;
  successMessage: string;
  referenceLabel: string;
  whatsappFollowUpLabel: string;
  resetLabel: string;
}

export interface SiteData {
  company: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    website: string;
    websiteUrl: string;
    location: string;
    experienceYears: string;
    experienceLabel: string;
    guaranteeYears: string;
    rating: string;
    reviewCount: string;
    ratingSummary: string;
    logo: ImageAsset;
  };
  topBar: {
    ratingText: string;
    whatsappLabel: string;
    whatsappHref: string;
    whatsappMessage: string;
  };
  navigation: {
    items: NavItem[];
    allServicesLabel: string;
    cta: CtaLink;
    mobileMenuOpenLabel: string;
    mobileMenuCloseLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    image: ImageAsset;
    primaryCTA: CtaLink;
    secondaryCTA: CtaLink;
    phoneCTA: {
      label: string;
      href: string;
    };
    experienceBadgeValue: string;
    experienceBadgeLine1: string;
    experienceBadgeLine2: string;
    stripItems: TrustBadge[];
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    description: string;
    viewAllLabel: string;
    viewAllHref: string;
    closeModalLabel: string;
    modalFeaturesHeading: string;
    items: ServiceItem[];
  };
  aboutSection: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: ImageAsset;
    highlights: TrustBadge[];
    primaryCTA: CtaLink;
    secondaryCTA: CtaLink;
  };
  gallerySection: {
    eyebrow: string;
    title: string;
    description: string;
    viewMoreLabel: string;
    viewMoreHref: string;
    lightboxLabel: string;
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
    emptyState: string;
    filters: GalleryFilter[];
    items: GalleryItem[];
  };
  testimonialsSection: {
    eyebrow: string;
    title: string;
    description: string;
    platformLabel: string;
    items: TestimonialItem[];
  };
  guaranteesSection: {
    eyebrow: string;
    title: string;
    description: string;
    serviceAreasHeading: string;
    serviceAreasDescription: string;
    items: GuaranteeDetail[];
  };
  quoteCta: {
    title: string;
    description: string;
    primaryCTA: CtaLink;
    phoneCTA: CtaLink;
    badges: {
      id: string;
      value: string;
      label: string;
      type: "rating" | "experience" | "insured";
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    directLinesHeading: string;
    directLinesDescription: string;
    whatsappCardTitle: string;
    whatsappCardDescription: string;
    whatsappButtonLabel: string;
    whatsappHref: string;
    whatsappNumberDisplay: string;
    expectationsHeading: string;
    expectations: string[];
    phones: PhoneLine[];
    form: ContactFormCopy;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    quickLinks: CtaLink[];
    servicesTitle: string;
    contactTitle: string;
    websiteLabel: string;
    copyright: string;
    bottomBadge: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    locale: string;
    icons: {
      favicon32: string;
      favicon192: string;
      appleTouch: string;
    };
  };
  pages: {
    homeLabel: string;
    featuredProjectsCount: number;
    homeServicesCtaLabel: string;
    homeAboutCtaLabel: string;
    homeProjectsCtaLabel: string;
    secondaryCta: CtaLink;
    about: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      storyEyebrow: string;
      storyTitle: string;
      storyParagraphs: string[];
      stats: { id: string; value: string; label: string }[];
      valuesEyebrow: string;
      valuesTitle: string;
      valuesDescription: string;
      values: ValueItem[];
    };
    services: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      processEyebrow: string;
      processTitle: string;
      processDescription: string;
      processSteps: ProcessStep[];
      faqTeaserTitle: string;
      faqTeaserDescription: string;
      faqTeaserCta: CtaLink;
      detail: {
        backToServicesLabel: string;
        overviewHeading: string;
        includedHeading: string;
        benefitsHeading: string;
        sidebarCardTitle: string;
        sidebarCardDescription: string;
        relatedProjectsEyebrow: string;
        relatedProjectsTitle: string;
        relatedFaqsTitle: string;
        otherServicesTitle: string;
      };
    };
    projects: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      note: string;
      ctaHeading: string;
      ctaDescription: string;
      ctaButton: CtaLink;
    };
    contact: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      businessInfoTitle: string;
      businessInfoItems: { label: string; value: string }[];
      availabilityNote: string;
      quickLinksTitle: string;
      quickLinks: CtaLink[];
    };
    getAQuote: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      formHeading: string;
      formDescription: string;
      guaranteeCardTitle: string;
      guaranteeCardDescription: string;
      assistantCalloutTitle: string;
      assistantCalloutDescription: string;
      openChatLabel: string;
    };
    faq: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      emptyState: string;
      stillHaveTitle: string;
      stillHaveDescription: string;
      openChatLabel: string;
      categories: { id: FaqCategoryId; label: string }[];
      items: FaqPageItem[];
    };
    guarantees: {
      seo: PageSeoMeta;
      eyebrow: string;
      title: string;
      subtitle: string;
      cards: {
        id: string;
        title: string;
        description: string;
        icon: GuaranteeIconName;
        accent?: "primary" | "warning";
      }[];
      serviceAreasHeading: string;
      serviceAreasDescription: string;
    };
  };
  aiAssistant: AiAssistantConfig;
}

export type BookingChannel = "chat" | "voice";

export type BookingFieldKey =
  | "name"
  | "phone"
  | "email"
  | "address"
  | "postcode"
  | "service"
  | "propertyType"
  | "problemDescription"
  | "urgency"
  | "preferredDate"
  | "preferredTime";

export interface BookingDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
  postcode: string;
  service: string;
  propertyType: string;
  problemDescription: string;
  urgency: string;
  preferredDate: string;
  preferredTime: string;
}

export interface BookingConfirmation {
  reference: string;
  channel: BookingChannel;
  submittedAt: string;
  details: BookingDetails;
  teamEmailSent: boolean;
  customerEmailSent: boolean;
}

export interface AssistantStarterPrompt {
  id: string;
  label: string;
  prompt: string;
}

export interface BookingFieldConfig {
  key: BookingFieldKey;
  label: string;
  shortLabel: string;
  placeholder: string;
  inputType: "text" | "tel" | "email" | "service" | "select" | "textarea" | "date";
  options?: string[];
  errorRequired: string;
  errorInvalid?: string;
}

export interface AiAssistantConfig {
  badgeLabel: string;
  noticeText: string;
  voiceTriggerButton: {
    label: string;
    sublabel: string;
    ariaLabel: string;
  };
  prompts: {
    chatSystemInstruction: string;
    voiceSystemInstruction: string;
    voiceName: string;
    voiceOpeningCue: string;
  };
  chat: {
    launcherLabel: string;
    launcherAriaLabel: string;
    closeAriaLabel: string;
    switchToVoiceLabel: string;
    headerTitle: string;
    headerSubtitle: string;
    welcomeMessage: string;
    bookActionLabel: string;
    bookActionPrompt: string;
    reviewDetailsLabel: string;
    inputPlaceholder: string;
    sendAriaLabel: string;
    resetChatLabel: string;
    progressLabelTemplate: string;
    typingLabel: string;
    errorTitle: string;
    errorFallback: string;
    retryLabel: string;
    readyPromptMessage: string;
    starterPrompts: AssistantStarterPrompt[];
  };
  voice: {
    modalTitle: string;
    modalSubtitle: string;
    closeAriaLabel: string;
    startCallLabel: string;
    callAgainLabel: string;
    connectingLabel: string;
    connectedBadge: string;
    disconnectedBadge: string;
    listeningLabel: string;
    speakingLabel: string;
    processingLabel: string;
    mutedLabel: string;
    readyLabel: string;
    endedLabel: string;
    errorLabel: string;
    micStartLabel: string;
    micStopLabel: string;
    muteLabel: string;
    unmuteLabel: string;
    endCallLabel: string;
    transcriptTitle: string;
    transcriptEmpty: string;
    callerSpeakerLabel: string;
    assistantSpeakerLabel: string;
    interimLabel: string;
    micPermissionError: string;
    connectionErrorFallback: string;
    callEndedSummaryPrompt: string;
    capturedFieldsTitle: string;
    reviewBookingLabel: string;
    interruptedHint: string;
    switchToChatLabel: string;
  };
  booking: {
    summaryTitle: string;
    summarySubtitle: string;
    pendingNotice: string;
    confirmationCheckboxLabel: string;
    confirmationRequiredError: string;
    editButtonLabel: string;
    confirmButtonLabel: string;
    submittingButtonLabel: string;
    saveEditLabel: string;
    cancelEditLabel: string;
    confirmedTitle: string;
    confirmedBadge: string;
    confirmedDescription: string;
    emailsSentSummary: string;
    referenceLabel: string;
    channelLabels: {
      chat: string;
      voice: string;
    };
    startNewLabel: string;
    closeLabel: string;
    editModeTitle: string;
    submitErrorTitle: string;
    submitErrorFallback: string;
    validationSummaryError: string;
    propertyTypeOptions: string[];
    urgencyOptions: string[];
    preferredTimeOptions: string[];
    fieldOrder: BookingFieldConfig[];
    emailTemplates: {
      teamSubjectTemplate: string;
      teamHeading: string;
      teamIntro: string;
      teamFooter: string;
      customerSubjectTemplate: string;
      customerHeading: string;
      customerIntro: string;
      customerPendingNote: string;
      customerDirectLinesHeading: string;
      customerFooter: string;
      referenceLabel: string;
      channelLabel: string;
      submittedLabel: string;
      statusValue: string;
    };
  };
}

