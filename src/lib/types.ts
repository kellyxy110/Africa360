export type Category =
  | "football"
  | "technology"
  | "lifestyle"
  | "travel"
  | "news"
  | "business"
  | "freedom-heritage";

export type HeritageSubcategory =
  | "ancient-africa"
  | "slavery"
  | "colonial-era"
  | "independence"
  | "freedom-fighters"
  | "pan-africanism"
  | "african-kingdoms"
  | "african-heroes"
  | "modern-africa";

export type FootballSubcategory =
  | "epl"
  | "champions-league"
  | "transfers"
  | "tactics"
  | "match-analysis"
  | "african-football"
  | "legends"
  | "fantasy";

export interface Author {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  role: string;
  twitter?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subheadline?: string;
  excerpt: string;
  content: string;
  category: Category;
  subcategory?: string;
  tags: string[];
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  heroImage: string;
  heroImageAlt: string;
  heroImageCredit?: string;
  readTime: number;
  wordCount: number;
  featured?: boolean;
  editorsPick?: boolean;
  views?: number;
  sources?: Source[];
  metaDescription: string;
}

export interface Source {
  title: string;
  url?: string;
  author?: string;
  year?: number;
}

export interface CategoryMeta {
  slug: Category;
  label: string;
  description: string;
  color: string;
  textColor: string;
  subcategories: { slug: string; label: string }[];
}

export interface NewsletterSignup {
  email: string;
  firstName?: string;
  source?: string;
  timestamp: string;
}

/* AI Feature types */

export interface SummaryResult {
  oneMinute: string;
  threeMinute: string;
  fullAnalysis: string;
}

export interface FootballAnalysisResult {
  directAnswer: string;
  tacticalContext: string;
  historicalComparison?: string;
  impact: string;
  watchNext: string;
}

export interface TravelPlanInput {
  startingCity: string;
  budget: "low" | "medium" | "high" | string;
  duration: string;
  travelType: string;
  companions: string;
}

export interface TravelDestination {
  name: string;
  country: string;
  reasoning: string;
  costEstimate: string;
  visaRequired: boolean;
  bestTime: string;
}

export interface TravelPlanResult {
  destinations: TravelDestination[];
  topItinerary: string;
  packingEssentials: string[];
}

export interface HistoricalGuideResult {
  introduction: string;
  timeline: { date: string; event: string }[];
  keyFigures: { name: string; role: string }[];
  legacy: string;
  myths: string;
  recommendedReading: string[];
  relatedTopics: string[];
}
