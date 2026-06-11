import type { Article, Author } from "@/lib/types";

export const AUTHORS: Author[] = [
  {
    id: "editor-1",
    name: "Chidi Okonkwo",
    bio: "Editor-in-Chief at Africa360. Former journalist with 10 years covering African affairs, technology, and football.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    role: "Editor-in-Chief",
    twitter: "@chidiokonkwo",
  },
  {
    id: "writer-2",
    name: "Amara Diallo",
    bio: "Technology writer and startup enthusiast covering Africa's innovation ecosystem.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    role: "Technology Editor",
  },
  {
    id: "writer-3",
    name: "Emeka Eze",
    bio: "Football analyst and tactics enthusiast. Been watching African football for 20 years.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    role: "Football Editor",
  },
  {
    id: "writer-4",
    name: "Fatima Hassan",
    bio: "Historian and researcher specializing in West African civilizations and freedom movements.",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop",
    role: "Heritage Correspondent",
  },
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: "1",
    slug: "complete-history-benin-kingdom",
    title: "The Complete History of the Benin Kingdom: Africa's Greatest Bronze Civilization",
    subheadline: "How a West African kingdom mastered bronze casting, built a powerful empire, and left a cultural legacy that still resonates today",
    excerpt:
      "Before European colonizers arrived on the shores of present-day Nigeria, the Benin Kingdom had already built one of the most sophisticated civilizations in human history. Its bronze works remain among the finest art ever created.",
    content: `<p>Before European colonizers arrived on the shores of present-day Nigeria, the Benin Kingdom had already built one of the most sophisticated civilizations in human history.</p>
<h2>Origins and Rise</h2>
<p>The Benin Kingdom, known in Yoruba as Ile-Ibinu (land of vexation), was founded around 900 CE in the forests of what is now Edo State, Nigeria. The Edo people, who founded and inhabited the kingdom, established a system of governance and cultural achievement that would last nearly a millennium.</p>
<h2>The Bronze Legacy</h2>
<p>What makes Benin truly exceptional is its mastery of bronze casting. The Benin Bronzes — thousands of metal plaques, sculptures, and other works of art — decorated the royal palace of the Oba of Benin. These works represent some of the finest examples of metalwork from any civilization in any era.</p>`,
    category: "freedom-heritage",
    subcategory: "african-kingdoms",
    tags: ["Benin Kingdom", "African History", "Nigeria", "Bronze Art"],
    author: AUTHORS[3],
    publishedAt: "2026-06-01T07:00:00Z",
    heroImage: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&h=630&fit=crop",
    heroImageAlt: "Ancient bronze sculpture from the Benin Kingdom",
    readTime: 12,
    wordCount: 2400,
    featured: true,
    editorsPick: true,
    views: 4250,
    sources: [
      { title: "Benin Kingdom: An Overview", author: "Philip Igbafe", year: 1979 },
      { title: "The Art of Benin", author: "Paula Ben-Amos", year: 1995 },
    ],
    metaDescription:
      "Explore the complete history of the Benin Kingdom — Africa's bronze civilization that built a powerful empire and created world-class art centuries before European contact.",
  },
  {
    id: "2",
    slug: "ai-changing-africa-2026",
    title: "How Artificial Intelligence Is Transforming Africa in 2026",
    subheadline: "From Lagos to Nairobi, AI is reshaping agriculture, healthcare, and finance across the continent",
    excerpt:
      "African entrepreneurs aren't just adopting AI — they're building AI solutions designed specifically for African problems. Here's how the continent is leading the charge.",
    content: `<p>In a Lagos co-working space, a team of engineers is training a machine learning model to predict crop disease in cassava plants before a farmer can see any visible symptoms. Three thousand kilometers away in Nairobi, another team is using AI to extend mobile banking to 40 million people who have never held a bank account.</p>
<h2>The African AI Advantage</h2>
<p>Unlike Silicon Valley, where AI applications are often built for problems that affluent users face, African AI developers are tackling fundamental human challenges: food security, access to healthcare, financial inclusion, and quality education.</p>`,
    category: "technology",
    subcategory: "artificial-intelligence",
    tags: ["AI", "Africa", "Technology", "Startups", "Innovation"],
    author: AUTHORS[1],
    publishedAt: "2026-06-05T12:00:00Z",
    heroImage: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200&h=630&fit=crop",
    heroImageAlt: "African tech professionals working with AI tools",
    readTime: 8,
    wordCount: 1600,
    featured: true,
    views: 3100,
    metaDescription:
      "AI is transforming Africa in 2026. From agriculture to healthcare and fintech, discover how African entrepreneurs are building AI for African problems.",
  },
  {
    id: "3",
    slug: "epl-season-preview-2026",
    title: "EPL 2026/27 Season Preview: Who Will Win the Title?",
    subheadline: "A complete tactical breakdown of all 20 Premier League clubs and their title prospects",
    excerpt:
      "The Premier League returns with new signings, tactical innovations, and African stars ready to make their mark. Our complete preview has everything you need to know.",
    content: `<p>The Premier League never sleeps. As another season approaches, the question dominating every football debate across Nigeria, Ghana, and South Africa is the same: who is lifting the trophy in May?</p>
<h2>The Title Contenders</h2>
<p>This season, the title race looks more competitive than it has been in years. Manchester City's dynasty faces its most serious challenge yet from an Arsenal side that has finally matched them financially and tactically.</p>`,
    category: "football",
    subcategory: "epl",
    tags: ["EPL", "Premier League", "Football", "Season Preview"],
    author: AUTHORS[2],
    publishedAt: "2026-06-06T09:00:00Z",
    heroImage: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200&h=630&fit=crop",
    heroImageAlt: "Premier League stadium packed with fans",
    readTime: 10,
    wordCount: 2000,
    featured: true,
    views: 5800,
    metaDescription:
      "Complete EPL 2026/27 season preview. Tactical analysis of all 20 clubs, transfer impact, and our title predictions.",
  },
  {
    id: "4",
    slug: "mansa-musa-life-legacy",
    title: "The Life and Legacy of Mansa Musa: The Richest Person Who Ever Lived",
    subheadline: "How the 14th-century Mali Emperor became history's wealthiest individual — and how his pilgrimage crashed the global gold market",
    excerpt:
      "In 1324, a single man's journey to Mecca was so extravagant that it destabilized the economy of Egypt and the Mediterranean for over a decade. That man was Mansa Musa, Emperor of Mali.",
    content: `<p>In 1324, a single man's journey to Mecca was so extravagant that it destabilized the economy of Egypt and the Mediterranean for over a decade. That man was Mansa Musa I, the Emperor of Mali — and arguably the wealthiest human being who ever lived.</p>
<h2>The Mali Empire</h2>
<p>To understand Mansa Musa, you must first understand the Mali Empire at its height. Spanning what is now Mali, Senegal, Gambia, Guinea, Guinea-Bissau, Ivory Coast, Niger, and Mauritania, the empire controlled trans-Saharan trade routes that moved gold, salt, and knowledge across the continent.</p>`,
    category: "freedom-heritage",
    subcategory: "ancient-africa",
    tags: ["Mansa Musa", "Mali Empire", "African History", "Ancient Africa"],
    author: AUTHORS[3],
    publishedAt: "2026-06-07T07:00:00Z",
    heroImage: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&h=630&fit=crop",
    heroImageAlt: "Ancient Mali Empire artwork depicting Mansa Musa",
    readTime: 11,
    wordCount: 2200,
    editorsPick: true,
    views: 6700,
    metaDescription:
      "The life and legacy of Mansa Musa, the 14th-century Mali Emperor and history's richest person. His 1324 pilgrimage to Mecca crashed the global gold market.",
  },
  {
    id: "5",
    slug: "nigerian-football-world-class-players",
    title: "Why Nigeria Keeps Producing World-Class Football Talent",
    subheadline: "The structural, cultural, and physical factors behind Nigeria's remarkable football production line",
    excerpt:
      "From Nwankwo Kanu to Victor Osimhen, Nigeria has produced world-class footballers for generations. The reasons go deeper than raw talent — they reveal something fundamental about how football is lived in Nigeria.",
    content: `<p>Victor Osimhen became the most expensive African footballer in history in 2025. But his success is not an anomaly — it's the latest chapter in a story that has seen Nigeria consistently produce elite footballers who reach the highest levels of the game.</p>
<h2>The Street Football Foundation</h2>
<p>Nigerian football begins on the streets. Unlike the academies that dominate development pathways in Europe, Nigerian footballers typically learn the game in unstructured environments — on concrete, dusty ground, or grass fields shared with goats and motorcycles.</p>`,
    category: "football",
    subcategory: "african-football",
    tags: ["Nigeria Football", "African Football", "Victor Osimhen", "Talent Development"],
    author: AUTHORS[2],
    publishedAt: "2026-06-08T12:00:00Z",
    heroImage: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1200&h=630&fit=crop",
    heroImageAlt: "Nigerian football players in action",
    readTime: 7,
    wordCount: 1400,
    views: 4400,
    metaDescription:
      "Why does Nigeria keep producing world-class footballers? We examine the cultural, structural, and physical reasons behind Nigeria's remarkable football talent pipeline.",
  },
  {
    id: "6",
    slug: "travel-africa-budget-guide-2026",
    title: "How to Travel Africa on a Budget in 2026: The Complete Guide",
    subheadline: "Explore 10 incredible African destinations without breaking the bank — practical tips from someone who has done it",
    excerpt:
      "Africa is one of the most incredible travel destinations on Earth. It's also far more affordable than most people think, if you know how to do it right.",
    content: `<p>The misconception that Africa is too expensive to explore is holding thousands of young Africans back from discovering their own continent. The truth? Africa has some of the best value-for-money travel experiences on Earth — if you know how to access them.</p>
<h2>The Budget African Traveller's Mindset</h2>
<p>Budget travel in Africa is not about suffering through uncomfortable experiences. It's about spending smartly — knowing which costs are negotiable, which splurges are worth it, and how to access the best experiences without the tourist premium.</p>`,
    category: "travel",
    subcategory: "budget-travel",
    tags: ["Budget Travel", "Africa Travel", "Travel Guide", "Nigeria"],
    author: AUTHORS[0],
    publishedAt: "2026-06-09T07:00:00Z",
    heroImage: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&h=630&fit=crop",
    heroImageAlt: "Beautiful African landscape with travellers",
    readTime: 9,
    wordCount: 1800,
    views: 3900,
    metaDescription:
      "Complete budget travel guide to Africa in 2026. Discover 10 incredible destinations, money-saving tips, and practical advice for African travellers.",
  },
];

export function getArticlesByCategory(category: string): Article[] {
  return MOCK_ARTICLES.filter((a) => a.category === category);
}

export function getFeaturedArticle(): Article {
  return MOCK_ARTICLES.find((a) => a.featured) ?? MOCK_ARTICLES[0];
}

export function getTrendingArticles(limit = 3): Article[] {
  return [...MOCK_ARTICLES].sort((a, b) => (b.views ?? 0) - (a.views ?? 0)).slice(0, limit);
}

export function getEditorsPicks(limit = 4): Article[] {
  return MOCK_ARTICLES.filter((a) => a.editorsPick).slice(0, limit);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return MOCK_ARTICLES.filter(
    (a) => a.id !== article.id && a.category === article.category
  ).slice(0, limit);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return MOCK_ARTICLES.find((a) => a.slug === slug);
}
