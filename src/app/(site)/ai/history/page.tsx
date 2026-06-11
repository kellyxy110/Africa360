import type { Metadata } from "next";
import HistoricalGuide from "@/components/ai/HistoricalGuide";
import { Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Historical Guide — Africa360",
  description:
    "Explore African history like never before. Ask about kingdoms, freedom fighters, colonialism, independence — deep-dive answers powered by AI.",
};

export default function HistoricalGuidePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-amber-100 rounded-lg">
            <Landmark size={16} className="text-amber-600" />
          </div>
          <span className="text-xs font-bold text-amber-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
            AI Feature
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-3">
          AI Historical Guide
        </h1>
        <p className="text-lg text-slate-600 font-[family-name:var(--font-inter)]">
          Explore 3,000 years of African history. Ask about kingdoms, empires, freedom
          fighters, colonialism, independence movements — and get scholarly answers
          centered on African perspectives.
        </p>
        <div className="mt-4 h-1 w-20 rounded-full bg-amber-400" />
      </div>

      <HistoricalGuide />
    </div>
  );
}
