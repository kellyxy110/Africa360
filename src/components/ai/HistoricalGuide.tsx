"use client";

import { useState } from "react";
import { Loader2, Search, BookOpen, Users, Clock, Lightbulb, ChevronRight } from "lucide-react";

interface TimelineEntry {
  date: string;
  event: string;
}

interface KeyFigure {
  name: string;
  role: string;
}

interface HistoricalResult {
  introduction: string;
  timeline: TimelineEntry[];
  keyFigures: KeyFigure[];
  legacy: string;
  myths: string;
  recommendedReading: string[];
  relatedTopics: string[];
  suggestedFollowUps: string[];
}

const SUGGESTED_TOPICS = [
  "The Mali Empire and Mansa Musa",
  "African independence movements",
  "The Benin Kingdom and its bronzes",
  "Thomas Sankara and Burkina Faso",
  "The transatlantic slave trade",
  "Queen Nzinga of Angola",
];

export default function HistoricalGuide() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HistoricalResult | null>(null);
  const [error, setError] = useState("");

  async function ask(q: string) {
    if (!q.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ai/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    ask(question);
  }

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about any African history topic, kingdom, figure, or era…"
            className="w-full pl-12 pr-32 py-4 border-2 border-slate-200 rounded-xl font-[family-name:var(--font-inter)] text-sm focus:outline-none focus:border-amber-400 transition-colors"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-amber-400 text-slate-900 text-sm font-bold rounded-lg hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-[family-name:var(--font-poppins)]"
          >
            {loading ? <Loader2 size={14} className="animate-spin" /> : "Explore"}
          </button>
        </div>

        {!result && !loading && (
          <div className="mt-4">
            <p className="text-xs text-slate-400 font-[family-name:var(--font-poppins)] uppercase tracking-wide mb-2">
              Popular topics
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setQuestion(t);
                    ask(t);
                  }}
                  className="text-sm px-3 py-1.5 bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 rounded-full text-slate-600 hover:text-amber-700 font-[family-name:var(--font-inter)] transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}
      </form>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-[family-name:var(--font-inter)] mb-6">
          {error}
        </div>
      )}

      {loading && (
        <div className="flex items-center justify-center gap-3 py-16 text-slate-400">
          <Loader2 size={20} className="animate-spin text-amber-400" />
          <span className="text-sm font-[family-name:var(--font-inter)]">
            Researching African history…
          </span>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          {result.introduction && (
            <div>
              <p className="text-slate-800 font-[family-name:var(--font-inter)] text-[15px] leading-relaxed whitespace-pre-line">
                {result.introduction}
              </p>
              <div className="mt-5 h-px bg-gradient-to-r from-amber-400 to-transparent" />
            </div>
          )}

          {result.timeline?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Clock size={16} className="text-amber-500" />
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-slate-900 text-sm uppercase tracking-wide">
                  Timeline
                </h3>
              </div>
              <div className="space-y-0">
                {result.timeline.map((entry, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 w-28 text-right pt-0.5">
                      <span className="text-xs font-bold text-amber-600 font-[family-name:var(--font-poppins)]">
                        {entry.date}
                      </span>
                    </div>
                    <div className="relative pl-5 border-l-2 border-amber-200 pb-4">
                      <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-amber-400" />
                      <p className="text-sm text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed">
                        {entry.event}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result.keyFigures?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Users size={16} className="text-blue-500" />
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-slate-900 text-sm uppercase tracking-wide">
                  Key Figures
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.keyFigures.map((fig, i) => (
                  <div
                    key={i}
                    className="p-3 bg-white border border-slate-100 rounded-xl"
                  >
                    <p className="font-semibold text-slate-900 text-sm font-[family-name:var(--font-inter)] mb-0.5">
                      {fig.name}
                    </p>
                    <p className="text-xs text-slate-500 font-[family-name:var(--font-inter)]">
                      {fig.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.legacy && (
              <div className="p-4 bg-green-50 border border-green-100 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen size={14} className="text-green-600" />
                  <h4 className="text-xs font-bold text-green-700 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
                    Legacy Today
                  </h4>
                </div>
                <p className="text-sm text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed">
                  {result.legacy}
                </p>
              </div>
            )}

            {result.myths && (
              <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={14} className="text-orange-500" />
                  <h4 className="text-xs font-bold text-orange-700 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
                    Common Myths
                  </h4>
                </div>
                <p className="text-sm text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed">
                  {result.myths}
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.recommendedReading?.length > 0 && (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-3">
                  Read More
                </h4>
                <ul className="space-y-1.5">
                  {result.recommendedReading.map((book, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-600 font-[family-name:var(--font-inter)] flex gap-1.5"
                    >
                      <span className="text-amber-500 shrink-0">→</span>
                      {book}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.suggestedFollowUps?.length > 0 && (
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-xs font-bold text-slate-600 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-3">
                  Explore Further
                </h4>
                <ul className="space-y-1.5">
                  {result.suggestedFollowUps.map((q, i) => (
                    <li key={i}>
                      <button
                        onClick={() => {
                          setQuestion(q);
                          ask(q);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="flex items-start gap-1.5 text-xs text-amber-700 hover:text-amber-900 font-[family-name:var(--font-inter)] text-left"
                      >
                        <ChevronRight size={11} className="shrink-0 mt-0.5" />
                        {q}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setResult(null);
                setQuestion("");
              }}
              className="text-xs text-slate-400 hover:text-amber-600 transition-colors font-[family-name:var(--font-inter)]"
            >
              ← Ask another question
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
