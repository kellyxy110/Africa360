import { Suspense } from "react";
import HeroSection from "@/components/home/HeroSection";
import SectionPreview from "@/components/home/SectionPreview";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import ArticleCard from "@/components/home/ArticleCard";
import HomeAnimations from "@/components/home/HomeAnimations";
import {
  getFeaturedArticle,
  getTrendingArticles,
  getEditorsPicks,
  getArticlesByCategory,
} from "@/data/mock-articles";
import Link from "next/link";
import { BookOpen, TrendingUp } from "lucide-react";

export default function HomePage() {
  const featuredArticle   = getFeaturedArticle();
  const trendingArticles  = getTrendingArticles(3);
  const editorsPicks      = getEditorsPicks(4);
  const footballArticles  = getArticlesByCategory("football").slice(0, 3);
  const technologyArticles = getArticlesByCategory("technology").slice(0, 3);
  const lifestyleArticles = getArticlesByCategory("lifestyle").slice(0, 3);
  const travelArticles    = getArticlesByCategory("travel").slice(0, 3);
  const heritageArticles  = getArticlesByCategory("freedom-heritage").slice(0, 3);

  return (
    <>
      <HeroSection article={featuredArticle} />

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-14">

        {/* Trending */}
        <section data-reveal data-chapter="trending">
          <div className="flex items-center gap-3 mb-6" data-reveal-heading>
            <TrendingUp size={22} className="text-amber-500" />
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900">
              Trending Now
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {trendingArticles.map((article) => (
              <div key={article.id} data-reveal-card>
                <ArticleCard article={article} size="md" />
              </div>
            ))}
          </div>
        </section>

        <hr className="gold-divider" />

        {/* Football */}
        {footballArticles.length > 0 && (
          <section data-reveal data-chapter="football">
            <SectionPreview
              title="Football"
              categorySlug="football"
              articles={footballArticles}
            />
          </section>
        )}

        {/* Technology */}
        {technologyArticles.length > 0 && (
          <section data-reveal data-chapter="tech">
            <SectionPreview
              title="Technology"
              categorySlug="technology"
              articles={technologyArticles}
            />
          </section>
        )}

        <hr className="gold-divider" />

        {/* Freedom & Heritage */}
        {heritageArticles.length > 0 && (
          <section
            data-reveal
            data-chapter="heritage"
            className="bg-amber-50 border border-amber-100 rounded-2xl p-6 md:p-10"
          >
            <div className="flex items-center gap-3 mb-6" data-reveal-heading>
              <div className="w-1 h-7 rounded-full bg-amber-400" />
              <div>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900">
                  Freedom & Heritage
                </h2>
                <p className="text-sm text-slate-500 font-[family-name:var(--font-inter)] mt-0.5">
                  Africa's history, kingdoms, and freedom movements
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {heritageArticles.map((article) => (
                <div key={article.id} data-reveal-card>
                  <ArticleCard article={article} size="md" />
                </div>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href="/freedom-heritage"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-400 text-slate-900 text-sm font-bold rounded-lg hover:bg-amber-300 transition-colors font-[family-name:var(--font-poppins)]"
              >
                <BookOpen size={16} />
                Explore Freedom & Heritage
              </Link>
            </div>
          </section>
        )}

        {/* Newsletter */}
        <section data-reveal data-chapter="newsletter">
          <NewsletterSignup />
        </section>

        {/* Lifestyle */}
        {lifestyleArticles.length > 0 && (
          <section data-reveal data-chapter="lifestyle">
            <SectionPreview
              title="Lifestyle"
              categorySlug="lifestyle"
              articles={lifestyleArticles}
            />
          </section>
        )}

        {/* Travel */}
        {travelArticles.length > 0 && (
          <section data-reveal data-chapter="travel">
            <SectionPreview
              title="Travel"
              categorySlug="travel"
              articles={travelArticles}
            />
          </section>
        )}

        {/* Editor's Picks */}
        {editorsPicks.length > 0 && (
          <section data-reveal data-chapter="editors">
            <div className="flex items-center gap-3 mb-6" data-reveal-heading>
              <div className="w-1 h-7 rounded-full bg-slate-900" />
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900">
                Editor's Picks
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {editorsPicks.map((article) => (
                <div key={article.id} data-reveal-card>
                  <ArticleCard article={article} size="sm" showExcerpt={false} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <HomeAnimations />
    </>
  );
}
