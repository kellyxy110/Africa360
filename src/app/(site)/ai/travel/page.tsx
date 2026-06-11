import type { Metadata } from "next";
import TravelPlanner from "@/components/ai/TravelPlanner";
import { Plane } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Travel Planner — Africa360",
  description:
    "Plan your African adventure with AI. Get destination recommendations, day-by-day itineraries, and costs in Naira — built for African travellers.",
};

export default function TravelPlannerPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-blue-100 rounded-lg">
            <Plane size={16} className="text-blue-600" />
          </div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
            AI Feature
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-3">
          AI Travel Planner
        </h1>
        <p className="text-lg text-slate-600 font-[family-name:var(--font-inter)]">
          Tell us your budget, how long you have, and where you want to go — and get a
          personalised Africa travel plan with costs in Naira, visa info, and day-by-day
          itineraries.
        </p>
        <div className="mt-4 h-1 w-20 rounded-full bg-blue-400" />
      </div>

      <TravelPlanner />
    </div>
  );
}
