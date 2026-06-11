import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/home/ArticleCard";
import { getArticlesByCategory } from "@/data/mock-articles";
import { CATEGORY_MAP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Freedom & Heritage",
  description:
    "Africa's kingdoms, freedom fighters, civilizations, and the history that shaped the world.",
};

const SUBSECTION_DESCRIPTIONS: Record<string, string> = {
  "ancient-africa": "Pre-colonial civilizations, kingdoms, and empires that built the world",
  "slavery": "The full, honest story of the slave trade and the fight for freedom",
  "colonial-era": "The Scramble for Africa, resistance movements, and the colonial legacy",
  "independence": "Liberation struggles, independence movements, and self-determination",
  "freedom-fighters": "Profiles of the men and women who fought for African freedom",
  "pan-africanism": "The ideology and movements that sought to unite the African people",
  "african-kingdoms": "Great kingdoms and empires from Songhai to Zimbabwe",
  "african-heroes": "Unsung heroes and remarkable Africans who changed history",
  "modern-africa": "Innovation, leadership, and Africa's story in the 21st century",
};

export default function FreedomHeritagePage() {
  const articles = getArticlesByCategory("freedom-heritage");
  const category = CATEGORY_MAP["freedom-heritage"];

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Hero section */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-8 md:p-12 mb-10">
        <div
          className="inline-block text-xs font-bold font-[family-name:var(--font-poppins)] uppercase tracking-wider px-3 py-1 rounded mb-3"
          style={{ backgroundColor: category.color, color: "#0F172A" }}
        >
          Flagship Section
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          Freedom & Heritage
        </h1>
        <p className="text-slate-600 font-[family-name:var(--font-inter)] text-lg max-w-3xl leading-relaxed mb-6">
          The section that makes Africa360 irreplaceable. Deep documentation of African
          civilizations, freedom movements, kingdoms, and heritage — stories that mainstream
          media ignores.
        </p>
        <div className="h-1 w-20 rounded-full bg-amber-400" />
      </div>

      {/* Sub-sections grid */}
      <div className="mb-12">
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900 mb-6">
          Explore by Topic
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {category.subcategories.map((sub) => (
            <Link
              key={sub.slug}
              href={`/freedom-heritage/${sub.slug}`}
              className="p-4 bg-white border border-amber-100 rounded-xl hover:border-amber-400 hover:bg-amber-50 transition-all group"
            >
              <span className="block text-sm font-semibold text-slate-800 group-hover:text-amber-700 font-[family-name:var(--font-poppins)] mb-1">
                {sub.label}
              </span>
              <span className="block text-xs text-slate-400 font-[family-name:var(--font-inter)] leading-tight line-clamp-2">
                {SUBSECTION_DESCRIPTIONS[sub.slug]}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Latest articles */}
      <div>
        <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900 mb-6">
          Latest Articles
        </h2>
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} size="md" />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400 font-[family-name:var(--font-inter)]">
            <p className="text-lg">Articles coming soon.</p>
            <p className="text-sm mt-2">We're building the most comprehensive African heritage archive online.</p>
          </div>
        )}
      </div>
    </div>
  );
}
