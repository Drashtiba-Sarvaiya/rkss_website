export type Language = 'en' | 'gu';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'industries'
  | 'contact'
  | 'privacy';

export type ServiceCategoryId =
  | 'personnel'
  | 'premises'
  | 'specialized'
  | 'facility';

export type ServiceId =
  | 'armed-guards'
  | 'unarmed-guards'
  | 'security-supervisors'
  | 'personal-bodyguard'
  | 'residential-security'
  | 'commercial-security'
  | 'industrial-security'
  | 'event-security'
  | 'night-patrolling'
  | 'housekeeping-services';

export type WhyPointId =
  | 'professional'
  | 'clientFocused'
  | 'safety'
  | 'reliable';

export type IndustryId =
  | 'residential'
  | 'corporate'
  | 'industrial'
  | 'commercial'
  | 'educational'
  | 'events';

export type ContactNumberId =
  | 'mainBusiness'
  | 'office'
  | 'fieldOfficer'
  | 'supervisor';

export interface ContactDirectoryEntry {
  id: ContactNumberId;
  display: string;
  tel: string;
  isPrimaryWhatsApp: boolean;
}

export const LANGUAGE_STORAGE_KEY = 'rkss_language';

/**
 * Strictly verified, language-invariant business details for
 * Raj Khodiyar Security Services (R.K.S.S.).
 */
export const COMPANY = {
  officialName: 'Raj Khodiyar Security Services',
  shortName: 'R.K.S.S.',
  proprietorEn: 'Yuvrajsinh Sarvaiya',
  psaraLicence: 'PSA/L/15/GJ/2025/NOV/2/3850',
  gstin: '24BSVPS6296N1ZF',
  email: 'jaykhodiyar3252@gmail.com',
  phoneDisplay: '+91 94263 43252',
  phoneTel: '+919426343252',
  whatsappNumber: '919426343252',
  pinCode: '364001',
  addressEn:
    'Shop No. 107, Bhavna Society Naka, Vijay Complex, Rajkot Highway, Bhavnagar, Gujarat 364001',
  assets: {
    logo: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_10.12.35_AM_600aa6fd.jpeg',
    proprietorPortrait:
      '/assets/aistudio/Confident_Executive_Portrait_in_Palm_Garden__1__65fcfc8e.png',
  },
} as const;

export const CONTACT_DIRECTORY: readonly ContactDirectoryEntry[] = [
  {
    id: 'mainBusiness',
    display: '+91 94263 43252',
    tel: '+919426343252',
    isPrimaryWhatsApp: true,
  },
  {
    id: 'office',
    display: '+91 95743 43252',
    tel: '+919574343252',
    isPrimaryWhatsApp: false,
  },
  {
    id: 'fieldOfficer',
    display: '+91 91571 89566',
    tel: '+919157189566',
    isPrimaryWhatsApp: false,
  },
  {
    id: 'supervisor',
    display: '+91 81604 93745',
    tel: '+918160493745',
    isPrimaryWhatsApp: false,
  },
] as const;

export const SERVICE_CATEGORY_ORDER: readonly ServiceCategoryId[] = [
  'personnel',
  'premises',
  'specialized',
  'facility',
] as const;

export const SERVICES_BY_CATEGORY: Record<ServiceCategoryId, readonly ServiceId[]> = {
  personnel: [
    'armed-guards',
    'unarmed-guards',
    'security-supervisors',
    'personal-bodyguard',
  ],
  premises: [
    'residential-security',
    'commercial-security',
    'industrial-security',
  ],
  specialized: ['event-security', 'night-patrolling'],
  facility: ['housekeeping-services'],
};

export const ALL_SERVICE_IDS: readonly ServiceId[] = [
  'armed-guards',
  'unarmed-guards',
  'security-supervisors',
  'personal-bodyguard',
  'residential-security',
  'commercial-security',
  'industrial-security',
  'event-security',
  'night-patrolling',
  'housekeeping-services',
] as const;

export const WHY_POINT_ORDER: readonly WhyPointId[] = [
  'professional',
  'clientFocused',
  'safety',
  'reliable',
] as const;

export const INDUSTRY_ORDER: readonly IndustryId[] = [
  'residential',
  'corporate',
  'industrial',
  'commercial',
  'educational',
  'events',
] as const;

export const INDUSTRY_SERVICE_MAP: Record<IndustryId, readonly ServiceId[]> = {
  residential: ['unarmed-guards', 'residential-security', 'night-patrolling', 'housekeeping-services'],
  corporate: ['unarmed-guards', 'security-supervisors', 'commercial-security', 'housekeeping-services'],
  industrial: ['armed-guards', 'unarmed-guards', 'security-supervisors', 'industrial-security', 'night-patrolling'],
  commercial: ['unarmed-guards', 'commercial-security', 'night-patrolling', 'housekeeping-services'],
  educational: ['unarmed-guards', 'security-supervisors', 'residential-security', 'housekeeping-services'],
  events: ['event-security', 'personal-bodyguard', 'security-supervisors', 'unarmed-guards'],
};

export const PAGE_IDS: readonly PageId[] = [
  'home',
  'about',
  'services',
  'industries',
  'contact',
  'privacy',
] as const;
