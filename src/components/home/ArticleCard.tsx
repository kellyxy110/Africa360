import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { Article } from "@/lib/types";
import { formatDateShort, getCategoryColor, getCategoryLabel, cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  size?: "sm" | "md" | "lg";
  showExcerpt?: boolean;
  className?: string;
}

export default function ArticleCard({
  article,
  size = "md",
  showExcerpt = true,
  className,
}: ArticleCardProps) {
  const categoryColor = getCategoryColor(article.category);
  const categoryLabel = getCategoryLabel(article.category);

  return (
    <article
      className={cn(
        "group bg-white rounded-lg overflow-hidden border border-gray-100 hover:border-amber-200 hover:shadow-md transition-all duration-200",
        className
      )}
    >
      {/* Thumbnail */}
      <Link href={`/${article.category}/${article.slug}`} className="block">
        <div
          className={cn(
            "relative overflow-hidden bg-slate-100",
            size === "lg" ? "aspect-[16/9]" : "aspect-[16/9]"
          )}
        >
          <Image
            src={article.heroImage}
            alt={article.heroImageAlt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Category badge */}
        <Link
          href={`/${article.category}`}
          className="inline-block text-xs font-bold font-[family-name:var(--font-poppins)] uppercase tracking-wider px-2 py-0.5 rounded mb-2"
          style={{ backgroundColor: categoryColor + "18", color: categoryColor }}
        >
          {categoryLabel}
        </Link>

        {/* Title */}
        <Link href={`/${article.category}/${article.slug}`}>
          <h3
            className={cn(
              "font-[family-name:var(--font-playfair)] font-bold leading-snug text-slate-900 group-hover:text-amber-600 transition-colors mb-2",
              size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-base"
            )}
          >
            {article.title}
          </h3>
        </Link>

        {/* Excerpt */}
        {showExcerpt && size !== "sm" && (
          <p className="text-sm text-slate-600 font-[family-name:var(--font-inter)] leading-relaxed mb-3 line-clamp-2">
            {article.excerpt}
          </p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-2 text-xs text-slate-400 font-[family-name:var(--font-poppins)]">
          <span>{article.author.name}</span>
          <span>·</span>
          <span>{formatDateShort(article.publishedAt)}</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {article.readTime}m read
          </span>
        </div>
      </div>
    </article>
  );
}
