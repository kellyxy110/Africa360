import Link from "next/link";
import Image from "next/image";
import { Clock, ArrowRight } from "lucide-react";
import type { Article } from "@/lib/types";
import { formatDate, getCategoryColor, getCategoryLabel } from "@/lib/utils";
import PaintedHeroCanvasClient from "@/components/three/PaintedHeroCanvasClient";

interface HeroSectionProps {
  article: Article;
}

export default function HeroSection({ article }: HeroSectionProps) {
  const categoryColor = getCategoryColor(article.category);
  const categoryLabel = getCategoryLabel(article.category);

  return (
    <section
      data-chapter="hero"
      className="relative w-full bg-slate-900 overflow-hidden"
      style={{ minHeight: "520px" }}
    >
      {/* Photo layer */}
      <Image
        src={article.heroImage}
        alt={article.heroImageAlt}
        fill
        priority
        className="object-cover opacity-35"
        sizes="100vw"
      />

      {/* Three.js painted texture overlay */}
      <PaintedHeroCanvasClient />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/65 to-transparent" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 flex flex-col justify-end min-h-[520px]">
        <div className="max-w-3xl" data-hero-content>
          <Link
            href={`/${article.category}`}
            className="inline-block text-xs font-bold font-[family-name:var(--font-poppins)] uppercase tracking-wider px-3 py-1 rounded mb-4"
            style={{ backgroundColor: categoryColor, color: "#fff" }}
          >
            {categoryLabel}
          </Link>

          <h1 className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
            <Link
              href={`/${article.category}/${article.slug}`}
              className="hover:text-amber-300 transition-colors"
            >
              {article.title}
            </Link>
          </h1>

          {article.subheadline && (
            <p className="text-slate-300 text-lg font-[family-name:var(--font-inter)] leading-relaxed mb-6">
              {article.subheadline}
            </p>
          )}

          <div className="meta flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-400 font-[family-name:var(--font-poppins)]">
              <span className="text-white font-medium">{article.author.name}</span>
              <span>·</span>
              <span>{formatDate(article.publishedAt)}</span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {article.readTime} min read
              </span>
            </div>
            <Link
              href={`/${article.category}/${article.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-400 text-slate-900 text-sm font-bold rounded hover:bg-amber-300 transition-colors font-[family-name:var(--font-poppins)]"
            >
              Read Story <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
