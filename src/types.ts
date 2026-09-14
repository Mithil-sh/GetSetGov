export type MessageRole = 'user' | 'assistant' | 'system';

export type CasteCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';

export type GenderOption = 'Male' | 'Female' | 'Other';

export type AreaType = 'Rural' | 'Urban';

export type OccupationStatus =
  | 'student'
  | 'working'
  | 'housewife_househusband'
  | 'unemployed'
  | 'retired'
  | 'other';

export type StudentLevel =
  | 'school'
  | '11th_12th'
  | 'undergraduate'
  | 'postgraduate'
  | 'phd';

export type WorkingType =
  | 'job'
  | 'business'
  | 'freelancer'
  | 'army'
  | 'agriculture'
  | 'other';

export interface UserProfile {
  state: string;
  age: number | string;
  gender: GenderOption;
  caste: CasteCategory;
  areaType: AreaType;
  annualFamilyIncome: string;
  occupationStatus: OccupationStatus;
  studentLevel?: StudentLevel;
  workingType?: WorkingType;
}

export interface ChatMessageItem {
  id: string;
  role: MessageRole;
  text: string;
  timestamp: string;
  jurisdiction?: string;
  category?: string;
  isStreaming?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  popularInquiries: string[];
}

export interface LegalTerm {
  term: string;
  plainMeaning: string;
  example: string;
  context: string;
}

export interface DocumentChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface JurisdictionOption {
  id: string;
  label: string;
  country: string;
  flag?: string;
  note?: string;
}

