export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  badge?: string;
  highlightApp?: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tag: string;
}

export interface BaniScenario {
  id: string;
  title: string;
  category: "BEGINNER" | "PRO PREP" | "WORKPLACE" | "DAILY LIFE" | "ACADEMICS";
  categoryLabel: string;
  description: string;
  iconName: string;
  sampleQuestions: string[];
  suggestedOpening: string;
}

export interface EbookItem {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  category: string;
  pages: number;
  format: string;
  description: string;
  coverGradient: string;
  previewExcerpt: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bani";
  text: string;
  timestamp: string;
  grammarCorrection?: string | null;
  tips?: string[];
  nativeTranslationHint?: string | null;
}

export interface MSMEInfo {
  companyName: string;
  enterpriseType: string;
  ministry: string;
  registrationDate: string;
  udyamStatus: string;
  city: string;
  state: string;
  pinCode: string;
  address: string;
  nicCode: string;
  activity: string;
}
