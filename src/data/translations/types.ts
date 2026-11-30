import type {
  ContactNumberId,
  IndustryId,
  PageId,
  ServiceCategoryId,
  ServiceId,
  WhyPointId,
} from '../company';

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  organization: string;
  serviceName: string;
  location: string;
  details: string;
}

export interface SiteDictionary {
  meta: {
    pageTitles: Record<PageId, string>;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    industries: string;
    contact: string;
    privacy: string;
    enquireNow: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    skipToContent: string;
  };
  common: {
    headOfficeAddress: string;
    serviceArea: string;
    proprietorName: string;
    proprietorRole: string;
    psaraLabel: string;
    gstinLabel: string;
    coverageLabel: string;
    phoneLabel: string;
    contactDirectoryHeading: string;
    contactDirectoryLabels: Record<ContactNumberId, string>;
    emailLabel: string;
    addressLabel: string;
    logoAlt: string;
    portraitAlt: string;
    requestQuote: string;
    exploreServices: string;
    contactOffice: string;
    learnMoreAboutUs: string;
    viewAllServices: string;
    viewAllIndustries: string;
    callNow: string;
  };
  home: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    crestCaption: string;
    crestLocationLine: string;
    credentialsHeading: string;
    servicesKicker: string;
    servicesHeading: string;
    servicesSubtitle: string;
    serviceCountSuffix: string;
    whyKicker: string;
    whyHeading: string;
    whySubtitle: string;
    industriesKicker: string;
    industriesHeading: string;
    industriesSubtitle: string;
    leadershipKicker: string;
    leadershipHeading: string;
    leadershipQuote: string;
    leadershipNote: string;
    leadershipCta: string;
    closingHeading: string;
    closingSubtitle: string;
    closingCta: string;
  };
  about: {
    kicker: string;
    title: string;
    subtitle: string;
    overviewHeading: string;
    overviewParagraphs: readonly string[];
    founderKicker: string;
    founderHeading: string;
    founderMessage: readonly string[];
    founderSignatureNote: string;
    visionMissionKicker: string;
    visionMissionHeading: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    credentialsKicker: string;
    credentialsHeading: string;
    credentialsSubtitle: string;
    credentialRows: readonly {
      label: string;
      value: string;
      note: string;
    }[];
    officeHeading: string;
    officeSubtitle: string;
  };
  servicesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    showingCountLabel: (count: number) => string;
    enquireForService: string;
    scopeLabel: string;
    ctaHeading: string;
    ctaSubtitle: string;
  };
  serviceCategories: Record<
    ServiceCategoryId,
    {
      index: string;
      title: string;
      summary: string;
    }
  >;
  services: Record<
    ServiceId,
    {
      category: ServiceCategoryId;
      title: string;
      description: string;
      highlights: readonly string[];
    }
  >;
  whyChooseUs: Record<
    WhyPointId,
    {
      index: string;
      title: string;
      description: string;
    }
  >;
  industriesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    alignedServicesLabel: string;
    enquireSectorCta: string;
    coverageBandHeading: string;
    coverageBandBody: string;
  };
  industries: Record<
    IndustryId,
    {
      index: string;
      title: string;
      summary: string;
      detail: string;
    }
  >;
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    detailsHeading: string;
    detailsIntro: string;
    directCallAction: string;
    directEmailAction: string;
    credentialsHeading: string;
    formHeading: string;
    formSubtitle: string;
    whatsappHint: string;
  };
  enquiryForm: {
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailOptionalHint: string;
    emailPlaceholder: string;
    organizationLabel: string;
    organizationOptionalHint: string;
    organizationPlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitButton: string;
    errors: {
      fullNameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      serviceRequired: string;
      detailsRequired: string;
    };
    confirmation: {
      heading: string;
      subtitle: string;
      previewLabel: string;
      openWhatsAppButton: string;
      copyMessageButton: string;
      copiedButton: string;
      editOrNewButton: string;
    };
    buildWhatsAppMessage: (payload: EnquiryPayload) => string;
  };
  privacyPage: {
    kicker: string;
    title: string;
    subtitle: string;
    effectiveNote: string;
    sections: readonly {
      index: string;
      heading: string;
      paragraphs: readonly string[];
    }[];
  };
  footer: {
    summary: string;
    navigationHeading: string;
    credentialsHeading: string;
    contactHeading: string;
    copyrightLine: (year: number) => string;
    privacyLinkLabel: string;
  };
}
