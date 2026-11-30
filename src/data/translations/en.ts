import { COMPANY } from '../company';
import type { SiteDictionary } from './types';

export const enDictionary: SiteDictionary = {
  meta: {
    pageTitles: {
      home: `${COMPANY.officialName} | Licensed Security Agency in Bhavnagar`,
      about: `About Us | ${COMPANY.officialName}`,
      services: `Security & Housekeeping Services | ${COMPANY.officialName}`,
      industries: `Industries We Serve | ${COMPANY.officialName}`,
      contact: `Contact Us | ${COMPANY.officialName}`,
      privacy: `Privacy Policy | ${COMPANY.officialName}`,
    },
  },
  nav: {
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    industries: 'Industries',
    contact: 'Contact Us',
    privacy: 'Privacy Policy',
    enquireNow: 'Enquire Now',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Select website language',
    skipToContent: 'Skip to main content',
  },
  common: {
    headOfficeAddress: COMPANY.addressEn,
    serviceArea: 'Bhavnagar and surrounding areas',
    proprietorName: COMPANY.proprietorEn,
    proprietorRole: 'Proprietor, Raj Khodiyar Security Services',
    psaraLabel: 'PSARA Licence No.',
    gstinLabel: 'GSTIN',
    coverageLabel: 'Service Coverage',
    phoneLabel: 'Phone & WhatsApp',
    contactDirectoryHeading: 'Contact Numbers',
    contactDirectoryLabels: {
      mainBusiness: 'Main Business / WhatsApp',
      office: 'Office Number',
      fieldOfficer: 'Field Officer',
      supervisor: 'Supervisor',
    },
    emailLabel: 'Official Email',
    addressLabel: 'Head Office',
    logoAlt: 'Official R.K.S.S. shield emblem of Raj Khodiyar Security Services',
    portraitAlt: 'Yuvrajsinh Sarvaiya, Proprietor of Raj Khodiyar Security Services',
    requestQuote: 'Request Security Quote',
    exploreServices: 'Explore Our Services',
    contactOffice: 'Contact Head Office',
    learnMoreAboutUs: 'About Our Agency',
    viewAllServices: 'View All 10 Services',
    viewAllIndustries: 'Explore All Industries',
    callNow: 'Call +91 94263 43252',
  },
  home: {
    heroKicker: 'PSARA-Licensed Security Agency · Bhavnagar, Gujarat',
    heroTitle: 'Disciplined Security & Facility Protection for Bhavnagar and Surrounding Areas',
    heroSubtitle:
      'Raj Khodiyar Security Services provides licensed security personnel, dedicated premises protection, event and night patrolling coverage, and reliable housekeeping support built on accountability and consistent supervision.',
    heroPrimaryCta: 'Request Security Quote',
    heroSecondaryCta: 'Explore Our Services',
    crestCaption: 'Official Shield Emblem · R.K.S.S.',
    crestLocationLine: 'Headquartered in Bhavnagar · Serving Bhavnagar & Surrounding Areas',
    credentialsHeading: 'Verified Statutory Registration',
    servicesKicker: 'Approved Service Divisions',
    servicesHeading: 'Four Focused Divisions Covering Ten Core Services',
    servicesSubtitle:
      'Every deployment is planned around site requirements, shift discipline, and clear supervisory reporting across Bhavnagar and surrounding areas.',
    serviceCountSuffix: 'services',
    whyKicker: 'Why Choose Us',
    whyHeading: 'Built on Discipline, Accountability, and Local Presence',
    whySubtitle:
      'Four practical operating principles guide how our management and deployed personnel safeguard every client site.',
    industriesKicker: 'Industries We Serve',
    industriesHeading: 'Dedicated Protection Across Six Core Sectors',
    industriesSubtitle:
      'From residential societies and corporate offices to industrial facilities and public gatherings, our teams adapt to the distinct routines of each environment.',
    leadershipKicker: 'Leadership',
    leadershipHeading: 'Direct Accountability From the Proprietor’s Desk',
    leadershipQuote:
      'Security is earned through daily punctuality, alert conduct at the gate, and honest communication with the families and organizations who place their trust in us.',
    leadershipNote:
      'Under the direct oversight of Proprietor Yuvrajsinh Sarvaiya, every site assignment receives attentive coordination from our Bhavnagar head office.',
    leadershipCta: 'Read Full Founder’s Message',
    closingHeading: 'Discuss Your Security or Housekeeping Requirement',
    closingSubtitle:
      'Share your site location, shift requirement, and service scope with our Bhavnagar office to receive a structured deployment proposal.',
    closingCta: 'Enquire via Contact Page',
  },
  about: {
    kicker: 'About Our Agency',
    title: 'Licensed Security Services Rooted in Bhavnagar',
    subtitle:
      'Raj Khodiyar Security Services is a registered proprietorship operating with verified Gujarat PSARA licensing and GST compliance to protect people, premises, and daily operations across Bhavnagar and surrounding areas.',
    overviewHeading: 'Agency Profile',
    overviewParagraphs: [
      'Headquartered on Rajkot Highway in Bhavnagar, Raj Khodiyar Security Services (R.K.S.S.) delivers structured manpower for guarding, premises protection, specialized event and patrolling duties, and facility housekeeping.',
      'We focus on steady, dependable execution rather than overstated claims. Every personnel deployment follows clear post instructions, proper uniform standards, punctual shift handovers, and regular communication with site decision-makers.',
      'Operating across Bhavnagar and surrounding areas, our agency works closely with housing society committees, business owners, factory managers, educational administrators, and event hosts who require accountable on-ground presence.',
    ],
    founderKicker: 'Founder’s Message',
    founderHeading: 'A Commitment to Disciplined Service',
    founderMessage: [
      'When a family, business, or institution entrusts its gates and premises to Raj Khodiyar Security Services, they are trusting us with their peace of mind. That responsibility shapes every decision we make.',
      'Our focus is straightforward: deploy courteous, attentive personnel, maintain active supervision, and stay directly accessible to every client whenever support is needed. We believe long-term relationships in Bhavnagar and surrounding areas are built through consistent daily performance, transparent statutory compliance, and straightforward communication.',
    ],
    founderSignatureNote: 'Proprietor · Raj Khodiyar Security Services',
    visionMissionKicker: 'Direction & Standards',
    visionMissionHeading: 'Our Vision and Mission',
    visionTitle: 'Our Vision',
    visionBody:
      'To be recognized across Bhavnagar and surrounding areas as a dependable, law-compliant security and facility support partner valued for disciplined conduct, integrity, and lasting client trust.',
    missionTitle: 'Our Mission',
    missionBody:
      'To protect residential, commercial, industrial, institutional, and event environments through attentive security personnel, tailored site coverage, active supervision, and responsive local support.',
    credentialsKicker: 'Statutory Verification',
    credentialsHeading: 'Official Business Credentials',
    credentialsSubtitle:
      'Clients can independently verify our agency registration, Gujarat PSARA licence, and GST registration prior to engagement.',
    credentialRows: [
      {
        label: 'Registered Agency Name',
        value: COMPANY.officialName,
        note: 'Proprietorship operated by Yuvrajsinh Sarvaiya',
      },
      {
        label: 'PSARA Licence Number',
        value: COMPANY.psaraLicence,
        note: 'Licensed under the Private Security Agencies (Regulation) Act in Gujarat',
      },
      {
        label: 'GSTIN',
        value: COMPANY.gstin,
        note: 'Active Goods and Services Tax registration for compliant invoicing',
      },
      {
        label: 'Service Coverage',
        value: 'Bhavnagar and surrounding areas',
        note: 'Direct operational coordination from our Bhavnagar head office',
      },
    ],
    officeHeading: 'Bhavnagar Head Office',
    officeSubtitle:
      'Visit or contact our main office to review site requirements and coordinate manpower deployment.',
  },
  servicesPage: {
    kicker: 'Service Catalog',
    title: 'Four Divisions. Ten Focused Security & Facility Services.',
    subtitle:
      'Filter by operational division to review our complete list of approved services across Bhavnagar and surrounding areas, and request a tailored quote for your exact requirement.',
    filterAll: 'All Services',
    showingCountLabel: (count: number) =>
      count === 1 ? 'Showing 1 approved service' : `Showing ${count} approved services`,
    enquireForService: 'Request Security Quote',
    scopeLabel: 'Operational Scope',
    ctaHeading: 'Need a Combined Deployment Plan?',
    ctaSubtitle:
      'Many sites combine guarding personnel, night patrolling, and housekeeping under one coordinated schedule. Share your site details and we will prepare a clear plan.',
  },
  serviceCategories: {
    personnel: {
      index: '01.',
      title: 'Security Personnel',
      summary:
        'Trained armed guards, unarmed guards, experienced supervisors, and personal bodyguards assigned according to site risk and protocol.',
    },
    premises: {
      index: '02.',
      title: 'Premises Security',
      summary:
        'Structured gate, perimeter, and routine site protection for residential societies, commercial buildings, and industrial units.',
    },
    specialized: {
      index: '03.',
      title: 'Specialized Security',
      summary:
        'Focused manpower for public or private events and scheduled after-hours night patrolling across sensitive zones.',
    },
    facility: {
      index: '04.',
      title: 'Facility Support',
      summary:
        'Consistent, well-managed housekeeping personnel maintaining clean, orderly common areas and workplace environments.',
    },
  },
  services: {
    'armed-guards': {
      category: 'personnel',
      title: 'Armed Security Guards',
      description:
        'Licensed armed security personnel deployed at high-value sites, sensitive entry points, and locations requiring heightened physical deterrence and disciplined vigilance.',
      highlights: [
        'Valid licensed armed deployment under applicable regulations',
        'Strict adherence to post orders and escalation protocol',
        'High-visibility deterrence at critical gates and asset zones',
      ],
    },
    'unarmed-guards': {
      category: 'personnel',
      title: 'Unarmed Security Guards',
      description:
        'Alert, uniformed unarmed security guards trained for gate duty, visitor register verification, courteous reception assistance, and routine perimeter observation.',
      highlights: [
        'Polite, firm visitor and vehicle register verification',
        'Punctual shift handovers with daily duty logs',
        'Continuous alertness across entry gates and lobbies',
      ],
    },
    'security-supervisors': {
      category: 'personnel',
      title: 'Security Supervisors',
      description:
        'Experienced site supervisors who coordinate multi-guard shifts, conduct surprise post checks, verify attendance, and act as the single operational point of contact for management.',
      highlights: [
        'Shift roster planning, muster verification, and uniform checks',
        'Routine site rounds and incident escalation reporting',
        'Direct liaison with facility managers and society committees',
      ],
    },
    'personal-bodyguard': {
      category: 'personnel',
      title: 'Personal Bodyguard Services',
      description:
        'Discreet, physically fit close-protection personnel for executives, business owners, visiting dignitaries, and families during travel, public appearances, or private engagements.',
      highlights: [
        'Attentive close-quarter accompaniment and route awareness',
        'Calm, professional demeanor in formal and public settings',
        'Flexible short-term or ongoing personal protection assignments',
      ],
    },
    'residential-security': {
      category: 'premises',
      title: 'Residential Security',
      description:
        'Dependable round-the-clock guarding for housing societies, apartment complexes, and private bungalows focused on resident safety, guest verification, and peaceful community living.',
      highlights: [
        'Structured entry verification for visitors, vendors, and deliveries',
        'Regular tower, parking, and boundary checks',
        'Courteous coordination with society office-bearers and residents',
      ],
    },
    'commercial-security': {
      category: 'premises',
      title: 'Commercial Security',
      description:
        'Professional guarding tailored to corporate offices, retail showrooms, shopping complexes, and business centers where brand presentation and visitor order matter equally.',
      highlights: [
        'Well-groomed lobby and entrance presence during business hours',
        'Parking discipline and after-hours premises checks',
        'Orderly handling of high daily visitor footfall',
      ],
    },
    'industrial-security': {
      category: 'premises',
      title: 'Industrial Security',
      description:
        'Disciplined gate and perimeter manpower for factories, manufacturing plants, yards, and warehouses safeguarding raw materials, dispatch movements, and staff shifts.',
      highlights: [
        'Material inward/outward gate pass and register checks',
        'Shift-change crowd flow and vehicle entry documentation',
        'Vigilant perimeter coverage across large industrial compounds',
      ],
    },
    'event-security': {
      category: 'specialized',
      title: 'Event Security',
      description:
        'Planned manpower deployment for corporate gatherings, social celebrations, cultural programs, and institutional functions to ensure smooth entry flow and calm crowd order.',
      highlights: [
        'Pre-event venue walk-through and entry-point positioning',
        'Guest flow coordination, VIP seating zone oversight, and parking order',
        'Uniformed teams briefed for polite, composed public interaction',
      ],
    },
    'night-patrolling': {
      category: 'specialized',
      title: 'Night Patrolling',
      description:
        'Dedicated after-hours patrolling rounds designed to deter trespassing, verify locked gates and perimeters, and maintain active vigilance across dark or low-activity hours.',
      highlights: [
        'Scheduled and staggered perimeter inspection rounds',
        'Lock, boundary, and exterior lighting status verification',
        'Immediate escalation and incident documentation when irregularities occur',
      ],
    },
    'housekeeping-services': {
      category: 'facility',
      title: 'Housekeeping Services',
      description:
        'Reliable, supervised housekeeping personnel keeping residential common areas, offices, commercial corridors, and institutional premises clean, hygienic, and presentable daily.',
      highlights: [
        'Daily floor, lobby, washroom, and common-area upkeep',
        'Structured cleaning routines aligned with site timings',
        'Dependable attendance and periodic supervisory inspection',
      ],
    },
  },
  whyChooseUs: {
    professional: {
      index: '01.',
      title: 'Professional Approach',
      description:
        'Uniformed discipline, clear post instructions, transparent statutory compliance under Gujarat PSARA and GST, and respectful conduct at every gate.',
    },
    clientFocused: {
      index: '02.',
      title: 'Client-Focused Solutions',
      description:
        'Every deployment is matched to your site layout, shift timings, and visitor flow rather than forcing a rigid one-size-fits-all template.',
    },
    safety: {
      index: '03.',
      title: 'Commitment to Safety',
      description:
        'Consistent alertness, diligent entry-register verification, and steady perimeter awareness focused on preventing risks before they disrupt operations.',
    },
    reliable: {
      index: '04.',
      title: 'Reliable Support',
      description:
        'Responsive local coordination from our Bhavnagar head office with active supervisory follow-through and dependable shift continuity.',
    },
  },
  industriesPage: {
    kicker: 'Sectors Served',
    title: 'Focused Protection Across Six Core Industries',
    subtitle:
      'Raj Khodiyar Security Services aligns its ten approved services with the practical routines and safety priorities of six key sectors across Bhavnagar and surrounding areas.',
    alignedServicesLabel: 'Aligned Approved Services',
    enquireSectorCta: 'Enquire for This Sector',
    coverageBandHeading: 'Serving Bhavnagar and Surrounding Areas',
    coverageBandBody:
      'Because our management team is based directly in Bhavnagar, client sites across the city and surrounding areas receive prompt site visits, direct supervision, and clear communication.',
  },
  industries: {
    residential: {
      index: '01.',
      title: 'Residential Societies',
      summary:
        'Gate discipline, visitor verification, night rounds, and common-area housekeeping for apartments, townships, and housing societies.',
      detail:
        'We help managing committees maintain peaceful, orderly premises where residents feel safe and guests, staff, and deliveries are logged courteously.',
    },
    corporate: {
      index: '02.',
      title: 'Corporate Offices',
      summary:
        'Presentable front-desk guarding, supervisory oversight, commercial premises security, and workplace housekeeping.',
      detail:
        'Our uniformed personnel represent your office professionally from the main entrance while keeping visitor logs accurate and work environments well maintained.',
    },
    industrial: {
      index: '03.',
      title: 'Industrial Facilities',
      summary:
        'Gate pass verification, material movement checks, armed or unarmed guarding, supervisory rounds, and night patrolling.',
      detail:
        'Factories, warehouses, and processing units rely on disciplined shift handovers and vigilant perimeter control to protect inventory, equipment, and personnel.',
    },
    commercial: {
      index: '04.',
      title: 'Commercial Establishments',
      summary:
        'Showroom, shopping complex, and business premises guarding paired with parking order, night patrolling, and housekeeping.',
      detail:
        'High-footfall commercial spaces benefit from calm, visible guarding during active retail hours and dependable lock-up verification after closing.',
    },
    educational: {
      index: '05.',
      title: 'Educational Institutions',
      summary:
        'Attentive campus gate monitoring, visitor logging, supervisory coordination, and hygienic campus housekeeping.',
      detail:
        'Schools, colleges, and training institutes require patient, vigilant personnel who manage student arrival and dispersal smoothly while keeping campus entry orderly.',
    },
    events: {
      index: '06.',
      title: 'Events & Functions',
      summary:
        'Structured crowd flow, entry-point verification, personal bodyguard support, and on-site supervisory teams.',
      detail:
        'Whether hosting a corporate conference, community gathering, or family function, our teams keep guest movement organized and discreetly safeguard key areas.',
    },
  },
  contactPage: {
    kicker: 'Contact Us',
    title: 'Connect With Our Bhavnagar Head Office',
    subtitle:
      'Reach out directly by phone, email, or the bilingual enquiry form below. Your enquiry will open directly in WhatsApp with all details cleanly formatted.',
    detailsHeading: 'Head Office & Direct Contact',
    detailsIntro:
      'We serve clients across Bhavnagar and surrounding areas from our main office on Rajkot Highway.',
    directCallAction: 'Call Office',
    directEmailAction: 'Send Email',
    credentialsHeading: 'Verified Statutory Details',
    formHeading: 'Security & Housekeeping Enquiry Form',
    formSubtitle:
      'Select your required service and share brief site details to generate a structured WhatsApp enquiry directly to +91 94263 43252.',
    whatsappHint:
      'Submitting prepares your message in English and opens WhatsApp for +91 94263 43252. You can also copy the formatted message with one click.',
  },
  enquiryForm: {
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Enter your full name',
    phoneLabel: 'Mobile Number',
    phonePlaceholder: '10-digit mobile number (e.g., 98765 43210)',
    emailLabel: 'Email Address',
    emailOptionalHint: 'Optional',
    emailPlaceholder: 'you@example.com',
    organizationLabel: 'Organization / Society Name',
    organizationOptionalHint: 'Optional',
    organizationPlaceholder: 'Company, society, institution, or venue name',
    serviceLabel: 'Required Service',
    servicePlaceholder: 'Select an approved service',
    locationLabel: 'Site Location',
    locationPlaceholder: 'Area in Bhavnagar or surrounding locality',
    detailsLabel: 'Requirement Details',
    detailsPlaceholder:
      'Share approximate number of personnel, shift preference (day/night), and start timeline',
    submitButton: 'Generate WhatsApp Enquiry',
    errors: {
      fullNameRequired: 'Please enter your full name.',
      phoneRequired: 'Please enter your 10-digit mobile number.',
      phoneInvalid: 'Please enter a valid 10-digit Indian mobile number.',
      emailInvalid: 'Please enter a valid email address or leave this field blank.',
      serviceRequired: 'Please select one of our approved services.',
      detailsRequired: 'Please share brief details about your requirement.',
    },
    confirmation: {
      heading: 'WhatsApp Enquiry Ready',
      subtitle:
        'Your structured enquiry for Raj Khodiyar Security Services has been prepared for +91 94263 43252. Use Open WhatsApp below if it did not open automatically, or copy the message directly.',
      previewLabel: 'Formatted Enquiry Message',
      openWhatsAppButton: 'Open WhatsApp',
      copyMessageButton: 'Copy Message',
      copiedButton: 'Message Copied',
      editOrNewButton: 'Edit Details',
    },
    buildWhatsAppMessage: (payload) => {
      const lines = [
        `Hello ${COMPANY.officialName},`,
        '',
        'I would like to enquire about your services:',
        `• Name: ${payload.fullName}`,
        `• Phone: ${payload.phone}`,
      ];
      if (payload.email) {
        lines.push(`• Email: ${payload.email}`);
      }
      if (payload.organization) {
        lines.push(`• Organization / Society: ${payload.organization}`);
      }
      lines.push(`• Service Required: ${payload.serviceName}`);
      if (payload.location) {
        lines.push(`• Site Location: ${payload.location}`);
      }
      lines.push(`• Requirement Details: ${payload.details}`);
      lines.push('', 'Please share further details and a suitable quotation.');
      return lines.join('\n');
    },
  },
  privacyPage: {
    kicker: 'Legal & Transparency',
    title: 'Privacy Policy',
    subtitle:
      'How Raj Khodiyar Security Services handles information shared through this website and direct enquiries.',
    effectiveNote: `Applies to ${COMPANY.officialName} (${COMPANY.shortName}), Bhavnagar, Gujarat`,
    sections: [
      {
        index: '01.',
        heading: 'Information You Voluntarily Provide',
        paragraphs: [
          'When you complete the Enquiry Form on this website, you voluntarily provide details such as your full name, mobile number, optional email address, organization or society name, requested service, site location, and requirement notes.',
          'This website does not require user accounts, does not collect payment details, and does not store your submitted enquiry form data on any hidden third-party marketing server.',
        ],
      },
      {
        index: '02.',
        heading: 'User-Initiated WhatsApp & Direct Communication',
        paragraphs: [
          `Submitting the enquiry form formats your message locally in your browser and opens a direct WhatsApp chat with Raj Khodiyar Security Services at ${COMPANY.phoneDisplay}. Your details are sent only when you confirm and send the message inside WhatsApp.`,
          `If you choose to contact us directly by telephone (${COMPANY.phoneDisplay}) or by email (${COMPANY.email}), we use the details you provide solely to respond to your enquiry, arrange site assessments, and prepare service proposals.`,
        ],
      },
      {
        index: '03.',
        heading: 'Browser Local Storage Usage',
        paragraphs: [
          'This website stores a single non-personal preference key (rkss_language) in your browser’s local storage strictly to remember whether you prefer viewing the site in English or Gujarati on return visits.',
          'We do not use advertising trackers, cross-site profiling cookies, or behavioral tracking scripts.',
        ],
      },
      {
        index: '04.',
        heading: 'Data Confidentiality & Non-Sharing',
        paragraphs: [
          'Client contact details and site requirement information shared with Raj Khodiyar Security Services are treated as confidential operational information and are never sold, rented, or disclosed to unrelated third parties, except where required by applicable Indian law or statutory authority.',
        ],
      },
      {
        index: '05.',
        heading: 'Privacy Questions & Contact',
        paragraphs: [
          `If you have any questions about this Privacy Policy or wish to request correction or deletion of enquiry correspondence previously sent to our office, please email ${COMPANY.email} or write to our Head Office at ${COMPANY.addressEn}.`,
        ],
      },
    ],
  },
  footer: {
    summary:
      'PSARA-licensed security and housekeeping partner headquartered in Bhavnagar, serving Bhavnagar and surrounding areas with disciplined manpower and dependable supervision.',
    navigationHeading: 'Pages',
    credentialsHeading: 'Statutory Credentials',
    contactHeading: 'Head Office & Contact',
    copyrightLine: (year: number) =>
      `© ${year} ${COMPANY.officialName}. All rights reserved.`,
    privacyLinkLabel: 'Privacy Policy',
  },
};
