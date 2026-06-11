import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/lib/types";
import ArticleCard from "./ArticleCard";
import { getCategoryColor } from "@/lib/utils";

interface SectionPreviewProps {
  title: string;
  categorySlug: string;
  articles: Article[];
  accentColor?: string;
}

export default function SectionPreview({
  title,
  categorySlug,
  articles,
  accentColor,
}: SectionPreviewProps) {
  const color = accentColor ?? getCategoryColor(categorySlug);

  return (
    <section>
      {/* Section header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1 h-7 rounded-full" style={{ backgroundColor: color }} />
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900">
            {title}
          </h2>
        </div>
        <Link
          href={`/${categorySlug}`}
          className="flex items-center gap-1 text-sm font-medium font-[family-name:var(--font-poppins)] hover:text-amber-600 transition-colors"
          style={{ color }}
        >
          View All <ArrowRight size={15} />
        </Link>
      </div>

      {/* Articles grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} size="md" />
        ))}
      </div>
    </section>
  );
}
