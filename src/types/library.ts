export type BookCategory =
  | 'K-Pop dan Entertainment'
  | 'Korean Food'
  | 'Culture and Traditions'
  | 'Korean Language'
  | 'History'
  | 'Tourism'
  | 'Lifestyle'
  | 'Interesting Facts';

export type ContentFormat = 'Buku Digital' | 'Monograf' | 'Ensiklopedia' | 'Buku Panduan';

export type AccessibilityFeature =
  | 'Ramah Disleksia'
  | 'Teks Besar'
  | 'Struktur Bab Jelas'
  | 'Ringkasan Suara';

export interface BookChapter {
  id: string;
  title: string;
  estimatedMinutes: number;
  paragraphs: string[];
}

export interface ProfileFactItem {
  label: string;
  value: string;
}

export interface ReferenceSource {
  label: string;
  url: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  contentType: ContentFormat;
  koreanName?: string;
  year: number;
  isbn: string;
  publisher: string;
  language: string;
  pages: number;
  totalCopies: number;
  availableCopies: number;
  coverUrl: string;
  coverTone: 'navy-sky' | 'sky-ice' | 'cobalt-cloud' | 'ocean-breeze';
  accessibilityFeatures: AccessibilityFeature[];
  synopsis: string;
  profileFacts: ProfileFactItem[];
  funFacts: string[];
  sources: ReferenceSource[];
  featured: boolean;
  readCount: number;
  chapters: BookChapter[];
  createdAt: string;
}

export interface ReadingPreferences {
  fontSize: number;
  lineHeight: number;
  theme: 'light-blue' | 'white' | 'night-navy';
  fontFamily: 'serif' | 'sans';
  readingGuide: boolean;
}

export interface ReadingProgress {
  chapterIndex: number;
  updatedAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'admin';
  status: 'active' | 'suspended';
  accessibilityPrefs: ReadingPreferences;
  favorites: string[];
  readingProgress: Record<string, ReadingProgress>;
  createdAt: string;
}

export interface Loan {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthor: string;
  bookCoverUrl: string;
  userId: string;
  userName: string;
  userEmail: string;
  borrowedAt: string;
  dueAt: string;
  returnedAt?: string;
  status: 'active' | 'returned';
  renewCount: number;
}

export interface AdminMemberRow extends PublicUser {
  activeLoansCount: number;
  totalLoansCount: number;
}

export interface AdminOverviewResponse {
  stats: {
    totalTitles: number;
    totalCopies: number;
    availableCopies: number;
    totalMembers: number;
    activeLoans: number;
    totalReads: number;
  };
  members: AdminMemberRow[];
  loans: Loan[];
}

export interface KPopCareerMilestone {
  year: string;
  title: string;
  description: string;
}

export interface KPopDiscographyItem {
  year: number;
  title: string;
  releaseType: string;
  highlightTrack: string;
  note: string;
}

export interface KPopGroupProfile {
  id: string;
  name: string;
  koreanName: string;
  debutYear: number;
  debutDate: string;
  agency: string;
  memberCount: string;
  fandomName: string;
  tagline: string;
  summary: string;
  imageUrl: string;
  accentGradient: string;
  profileFacts: ProfileFactItem[];
  funFacts: string[];
  careerJourney: KPopCareerMilestone[];
  discography: KPopDiscographyItem[];
  sources: ReferenceSource[];
  relatedBookIds: string[];
}

