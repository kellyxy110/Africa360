import type { Metadata } from "next";
import FootballAnalyst from "@/components/ai/FootballAnalyst";
import { Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Football Analyst — Africa360",
  description:
    "Ask anything about football — tactics, players, transfers, history. Get expert analysis with an African angle, powered by AI.",
};

export default function FootballAnalystPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-green-100 rounded-lg">
            <Trophy size={16} className="text-green-600" />
          </div>
          <span className="text-xs font-bold text-green-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
            AI Feature
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-3">
          AI Football Analyst
        </h1>
        <p className="text-lg text-slate-600 font-[family-name:var(--font-inter)]">
          Your personal football expert. Ask about tactics, players, transfers, the
          Premier League, AFCON — anything. Always with an African angle.
        </p>
        <div className="mt-4 h-1 w-20 rounded-full" style={{ backgroundColor: "#16A34A" }} />
      </div>

      <FootballAnalyst />
    </div>
  );
}
