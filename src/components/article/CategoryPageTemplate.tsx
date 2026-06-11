import ArticleCard from "@/components/home/ArticleCard";
import type { Article } from "@/lib/types";
import type { CategoryMeta } from "@/lib/types";

interface CategoryPageTemplateProps {
  category: CategoryMeta;
  articles: Article[];
}

export default function CategoryPageTemplate({
  category,
  articles,
}: CategoryPageTemplateProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Category hero */}
      <div className="mb-10">
        <div
          className="inline-block text-xs font-bold font-[family-name:var(--font-poppins)] uppercase tracking-wider px-3 py-1 rounded mb-3"
          style={{ backgroundColor: category.color, color: category.textColor }}
        >
          {category.label}
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-3">
          {category.label}
        </h1>
        <p className="text-slate-600 font-[family-name:var(--font-inter)] text-lg max-w-2xl">
          {category.description}
        </p>
        <div
          className="mt-4 h-1 w-20 rounded-full"
          style={{ backgroundColor: category.color }}
        />
      </div>

      {/* Sub-category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          className="px-4 py-1.5 text-sm font-medium rounded-full text-white font-[family-name:var(--font-poppins)]"
          style={{ backgroundColor: category.color }}
        >
          All
        </button>
        {category.subcategories.map((sub) => (
          <button
            key={sub.slug}
            className="px-4 py-1.5 text-sm font-medium rounded-full bg-slate-100 text-slate-600 hover:opacity-80 transition-opacity font-[family-name:var(--font-poppins)]"
          >
            {sub.label}
          </button>
        ))}
      </div>

      {/* Articles grid */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} size="md" />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-slate-400 font-[family-name:var(--font-inter)]">
          <p className="text-lg">Articles coming soon.</p>
          <p className="text-sm mt-2">
            Check back shortly for our first {category.label.toLowerCase()} stories.
          </p>
        </div>
      )}
    </div>
  );
}
