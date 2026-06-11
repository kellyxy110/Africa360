"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import ArticleCard from "@/components/home/ArticleCard";
import { MOCK_ARTICLES } from "@/data/mock-articles";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = query.trim().length > 1
    ? MOCK_ARTICLES.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          a.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-slate-900 mb-8">
        Search Africa360
      </h1>

      {/* Search input */}
      <div className="relative mb-10">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, topics, history…"
          autoFocus
          className="w-full pl-12 pr-4 py-4 text-lg border-2 border-slate-200 rounded-xl focus:outline-none focus:border-amber-400 font-[family-name:var(--font-inter)]"
        />
      </div>

      {/* Results */}
      {query.trim().length > 1 && (
        <div>
          <p className="text-sm text-slate-500 font-[family-name:var(--font-poppins)] mb-6">
            {results.length} result{results.length !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {results.map((article) => (
                <ArticleCard key={article.id} article={article} size="md" />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400 font-[family-name:var(--font-inter)]">
              <p className="text-lg">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-sm mt-2">Try different keywords or browse a category.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
