import type { CategoryMeta } from "./types";

export const SITE_NAME = "Africa360 Magazine";
export const SITE_TAGLINE = "Stories. Culture. Innovation. Freedom.";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://africa360.com";
export const SITE_DESCRIPTION =
  "Africa360 is Africa's premier digital magazine covering football, technology, lifestyle, travel, news, business, and the rich heritage of the African continent.";

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "football",
    label: "Football",
    description:
      "Match analysis, tactics, transfers, and the stories behind Africa's beautiful game.",
    color: "#16A34A",
    textColor: "#FFFFFF",
    subcategories: [
      { slug: "epl", label: "EPL" },
      { slug: "champions-league", label: "Champions League" },
      { slug: "transfers", label: "Transfers" },
      { slug: "tactics", label: "Tactics" },
      { slug: "match-analysis", label: "Match Analysis" },
      { slug: "african-football", label: "African Football" },
      { slug: "legends", label: "Legends" },
      { slug: "fantasy", label: "Fantasy Football" },
    ],
  },
  {
    slug: "technology",
    label: "Technology",
    description:
      "AI, startups, gadgets, and the digital revolution reshaping Africa.",
    color: "#2563EB",
    textColor: "#FFFFFF",
    subcategories: [
      { slug: "artificial-intelligence", label: "Artificial Intelligence" },
      { slug: "software", label: "Software" },
      { slug: "startups", label: "Startups" },
      { slug: "gadgets", label: "Gadgets" },
      { slug: "cybersecurity", label: "Cybersecurity" },
      { slug: "programming", label: "Programming" },
      { slug: "digital-marketing", label: "Digital Marketing" },
      { slug: "future-tech", label: "Future Tech" },
    ],
  },
  {
    slug: "lifestyle",
    label: "Lifestyle",
    description:
      "Practical guides for career, wellness, productivity, and thriving as a modern African.",
    color: "#9333EA",
    textColor: "#FFFFFF",
    subcategories: [
      { slug: "productivity", label: "Productivity" },
      { slug: "wellness", label: "Wellness" },
      { slug: "relationships", label: "Relationships" },
      { slug: "education", label: "Education" },
      { slug: "personal-growth", label: "Personal Growth" },
      { slug: "career", label: "Career" },
      { slug: "fashion", label: "Fashion" },
      { slug: "culture", label: "Culture" },
    ],
  },
  {
    slug: "travel",
    label: "Travel",
    description:
      "Destination guides, visa tips, and travel inspiration written by Africans, for Africans.",
    color: "#EA580C",
    textColor: "#FFFFFF",
    subcategories: [
      { slug: "nigeria", label: "Nigeria" },
      { slug: "africa", label: "Africa" },
      { slug: "international", label: "International" },
      { slug: "budget-travel", label: "Budget Travel" },
      { slug: "hotels", label: "Hotels" },
      { slug: "visa-guides", label: "Visa Guides" },
      { slug: "food-tourism", label: "Food Tourism" },
      { slug: "adventure", label: "Adventure" },
    ],
  },
  {
    slug: "news",
    label: "News",
    description:
      "Contextual African news — not just headlines, but meaning and analysis.",
    color: "#DC2626",
    textColor: "#FFFFFF",
    subcategories: [
      { slug: "politics", label: "Politics" },
      { slug: "economy", label: "Economy" },
      { slug: "global-affairs", label: "Global Affairs" },
      { slug: "education", label: "Education" },
      { slug: "technology", label: "Technology" },
      { slug: "sports", label: "Sports" },
      { slug: "culture", label: "Culture" },
    ],
  },
  {
    slug: "business",
    label: "Business",
    description:
      "Startups, investing, entrepreneurship, and building wealth on the continent.",
    color: "#0D9488",
    textColor: "#FFFFFF",
    subcategories: [
      { slug: "startups", label: "Startups" },
      { slug: "investing", label: "Investing" },
      { slug: "entrepreneurship", label: "Entrepreneurship" },
      { slug: "finance", label: "Finance" },
      { slug: "e-commerce", label: "E-Commerce" },
      { slug: "wealth-building", label: "Wealth Building" },
    ],
  },
  {
    slug: "freedom-heritage",
    label: "Freedom & Heritage",
    description:
      "Africa's kingdoms, freedom fighters, civilizations, and the history that shaped the world.",
    color: "#F59E0B",
    textColor: "#0F172A",
    subcategories: [
      { slug: "ancient-africa", label: "Ancient Africa" },
      { slug: "slavery", label: "Slavery" },
      { slug: "colonial-era", label: "Colonial Era" },
      { slug: "independence", label: "Independence" },
      { slug: "freedom-fighters", label: "Freedom Fighters" },
      { slug: "pan-africanism", label: "Pan-Africanism" },
      { slug: "african-kingdoms", label: "African Kingdoms" },
      { slug: "african-heroes", label: "African Heroes" },
      { slug: "modern-africa", label: "Modern Africa" },
    ],
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
) as Record<string, CategoryMeta>;

export const NAV_LINKS = [
  { href: "/football", label: "Football" },
  { href: "/technology", label: "Technology" },
  { href: "/lifestyle", label: "Lifestyle" },
  { href: "/travel", label: "Travel" },
  { href: "/news", label: "News" },
  { href: "/business", label: "Business" },
  { href: "/freedom-heritage", label: "Freedom & Heritage" },
];

export const SECONDARY_NAV = [
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/newsletter", label: "Newsletter" },
];

export const AI_TOOLS = [
  {
    id: "summarizer",
    title: "AI News Summarizer",
    description: "Get any long article in 1-minute, 3-minute, or full analysis format.",
    href: "/ai/summarizer",
    icon: "FileText",
  },
  {
    id: "football",
    title: "AI Football Analyst",
    description: "Ask anything about football — tactics, matches, players, history.",
    href: "/ai/football",
    icon: "Trophy",
  },
  {
    id: "travel",
    title: "AI Travel Planner",
    description: "Get personalized Africa travel itineraries with costs and visa info.",
    href: "/ai/travel",
    icon: "Map",
  },
  {
    id: "history",
    title: "AI Historical Guide",
    description: "Explore African history, kingdoms, and freedom movements with depth.",
    href: "/ai/history",
    icon: "BookOpen",
  },
];
