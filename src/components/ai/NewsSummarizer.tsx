"use client";

import { useState } from "react";
import { Loader2, Clock, FileText, BookOpen, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SummaryResult } from "@/lib/types";

type Tab = "oneMinute" | "threeMinute" | "fullAnalysis";

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { id: "oneMinute", label: "1-Min Read", icon: Clock },
  { id: "threeMinute", label: "3-Min Read", icon: FileText },
  { id: "fullAnalysis", label: "Full Analysis", icon: BookOpen },
];

export default function NewsSummarizer() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SummaryResult | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("oneMinute");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (text.trim().length < 50) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ai/summarizer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to summarize");
      setResult(data);
      setActiveTab("oneMinute");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-8">
        <label className="block text-sm font-semibold text-slate-700 font-[family-name:var(--font-poppins)] mb-2">
          Paste article text
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste any news article here — from any source, any length. Africa360 AI will summarize it with African context and analysis…"
          rows={8}
          className="w-full p-4 border-2 border-slate-200 rounded-xl font-[family-name:var(--font-inter)] text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-400 resize-none transition-colors"
        />
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-slate-400 font-[family-name:var(--font-inter)]">
            {text.length > 0
              ? text.length < 50
                ? `${text.length} chars — need at least 50`
                : `${text.length.toLocaleString()} chars`
              : "No minimum length — longer articles produce richer analysis"}
          </span>
          <button
            type="submit"
            disabled={loading || text.trim().length < 50}
            className="flex items-center gap-2 px-6 py-2.5 bg-amber-400 text-slate-900 font-semibold rounded-lg hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-[family-name:var(--font-poppins)] text-sm"
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Summarizing…
              </>
            ) : (
              <>
                <Sparkles size={15} />
                Summarize
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-[family-name:var(--font-inter)] mb-6">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex border-b border-slate-100">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors font-[family-name:var(--font-poppins)]",
                  activeTab === id
                    ? "bg-amber-50 text-amber-700 border-b-2 border-amber-400"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                )}
              >
                <Icon size={14} />
                {label}
              </button>
            ))}
          </div>
          <div className="p-6">
            <p className="text-slate-700 font-[family-name:var(--font-inter)] text-[15px] leading-relaxed whitespace-pre-line">
              {result[activeTab]}
            </p>
          </div>
          <div className="px-6 pb-5">
            <button
              onClick={() => { setText(""); setResult(null); }}
              className="text-xs text-slate-400 hover:text-amber-600 transition-colors font-[family-name:var(--font-inter)]"
            >
              Summarize another article →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
