export type AppLanguage = 'EN' | 'TR';

export type ThemeMode = 'DARK' | 'LIGHT' | 'SYSTEM';

export interface LocalizedText {
  en: string;
  tr: string;
}

export function getLocalized(text: LocalizedText, language: AppLanguage): string {
  return language === 'EN' ? text.en : text.tr;
}

export type SolutionCategory =
  | 'ALL'
  | 'DEFENSE_AVIATION'
  | 'SMART_SYSTEMS'
  | 'BIOMEDICAL'
  | 'CUSTOM_RD';

export const SOLUTION_CATEGORIES: { id: SolutionCategory; label: LocalizedText }[] = [
  { id: 'ALL', label: { en: 'All', tr: 'Tümü' } },
  { id: 'DEFENSE_AVIATION', label: { en: 'Defense & Aviation', tr: 'Savunma & Havacılık' } },
  { id: 'SMART_SYSTEMS', label: { en: 'Smart Systems', tr: 'Akıllı Sistemler' } },
  { id: 'BIOMEDICAL', label: { en: 'Biomedical', tr: 'Biyomedikal' } },
  { id: 'CUSTOM_RD', label: { en: 'Custom R&D', tr: 'Özel Ar-Ge' } },
];

export interface SpecItem {
  key: LocalizedText;
  value: LocalizedText;
}

export type SolutionIcon =
  | 'BOLT'
  | 'LOCKER'
  | 'MEDICAL'
  | 'CIRCUIT'
  | 'ANALYTICS'
  | 'LAYERS';

export interface NovenixSolution {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: SolutionCategory;
  sector: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  specs: SpecItem[];
  imageUrl?: string;
  icon: SolutionIcon;
  isFlagship?: boolean;
}

export interface EngineeringCapability {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  icon: SolutionIcon;
}

export interface ContactChannelInfo {
  companyName: LocalizedText;
  address: string;
  phoneDisplay: string;
  phoneUri: string;
  whatsappNumber: string;
  email: string;
  websiteUrl: string;
  latitude: number;
  longitude: number;
}

export type NavRoute = 'home' | 'solutions' | 'lab' | 'web' | 'connect';

export type LabToolTab = 'PCB_TRACE' | 'OHMS_SMD' | 'RFQ_BUILDER';

export interface RfqFormState {
  companyOrProject: string;
  contactName: string;
  sector: string;
  timeline: string;
  selectedScopes: string[];
  notes: string;
}

export interface UserPreferences {
  language: AppLanguage;
  themeMode: ThemeMode;
  bookmarkedIds: string[];
  lastPcbCurrentAmps: number;
  lastPcbTempRiseC: number;
  lastPcbCopperOz: number;
}
