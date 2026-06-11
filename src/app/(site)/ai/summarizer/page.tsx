import type { Metadata } from "next";
import NewsSummarizer from "@/components/ai/NewsSummarizer";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "AI News Summarizer — Africa360",
  description:
    "Paste any article and get instant 1-minute, 3-minute, and full analysis summaries with African context — powered by AI.",
};

export default function SummarizerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-amber-100 rounded-lg">
            <Sparkles size={16} className="text-amber-600" />
          </div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
            AI Feature
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-3">
          AI News Summarizer
        </h1>
        <p className="text-lg text-slate-600 font-[family-name:var(--font-inter)]">
          Paste any article — from any source. Get it summarized in 1 minute, 3 minutes,
          or a full analysis with African context and perspective.
        </p>
        <div className="mt-4 h-1 w-20 rounded-full bg-amber-400" />
      </div>

      <NewsSummarizer />
    </div>
  );
}
