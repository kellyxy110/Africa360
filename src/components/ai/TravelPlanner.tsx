"use client";

import { useState } from "react";
import { Loader2, MapPin, Plane, Shield, UtensilsCrossed, Package, ChevronDown } from "lucide-react";

interface TravelDestination {
  name: string;
  country: string;
  reasoning: string;
  costEstimate: string;
  visaRequired: boolean;
  bestTime: string;
  highlights: string[];
}

interface TravelResult {
  destinations: TravelDestination[];
  topItinerary: string;
  gettingThere: string;
  accommodation: string;
  packingEssentials: string[];
  safetyTips: string[];
  localFood: string[];
}

const TRAVEL_TYPES = [
  "Adventure",
  "Beach",
  "Culture & History",
  "Business",
  "Relaxation",
  "Safari",
  "City Break",
];

const COMPANIONS = ["Solo", "Couple", "Family with kids", "Group of friends", "Honeymoon"];

const BUDGETS = [
  { value: "budget (under ₦500,000)", label: "Budget  (under ₦500k)" },
  { value: "mid-range (₦500,000–₦1,500,000)", label: "Mid-range  (₦500k – ₦1.5M)" },
  { value: "premium (above ₦1,500,000)", label: "Premium  (₦1.5M+)" },
];

const DURATIONS = [
  "Weekend (2–3 days)",
  "Short trip (4–6 days)",
  "One week",
  "Two weeks",
  "One month+",
];

export default function TravelPlanner() {
  const [form, setForm] = useState({
    startingCity: "",
    budget: "",
    duration: "",
    travelType: "",
    companions: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TravelResult | null>(null);
  const [error, setError] = useState("");
  const [activeDestination, setActiveDestination] = useState(0);

  const isValid =
    form.startingCity.trim() && form.budget && form.duration && form.travelType;

  function update(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ai/travel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, companions: form.companions || "Solo" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to plan trip");
      setResult(data);
      setActiveDestination(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (result) {
    const dest = result.destinations?.[activeDestination];
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-slate-900">
            Your Trip Plan
          </h3>
          <button
            onClick={() => setResult(null)}
            className="text-sm text-amber-600 hover:text-amber-700 font-semibold font-[family-name:var(--font-poppins)]"
          >
            Plan another trip
          </button>
        </div>

        {/* Destination tabs */}
        {result.destinations?.length > 0 && (
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-3">
              Recommended Destinations
            </p>
            <div className="flex gap-2 mb-4 flex-wrap">
              {result.destinations.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setActiveDestination(i)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold font-[family-name:var(--font-poppins)] border transition-colors ${
                    activeDestination === i
                      ? "bg-[#0F172A] text-white border-[#0F172A]"
                      : "border-slate-200 text-slate-600 hover:border-slate-400"
                  }`}
                >
                  <MapPin size={12} />
                  {d.name}
                </button>
              ))}
            </div>

            {dest && (
              <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-slate-900">
                      {dest.name}, {dest.country}
                    </h4>
                    <p className="text-sm text-slate-500 font-[family-name:var(--font-inter)]">
                      Best time: {dest.bestTime}
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <p className="text-sm font-bold text-green-700 font-[family-name:var(--font-poppins)]">
                      {dest.costEstimate}
                    </p>
                    <span
                      className={`inline-block mt-1 text-xs px-2 py-0.5 rounded font-[family-name:var(--font-poppins)] ${
                        dest.visaRequired
                          ? "bg-orange-100 text-orange-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {dest.visaRequired ? "Visa required" : "No visa needed"}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-slate-600 font-[family-name:var(--font-inter)] mb-3">
                  {dest.reasoning}
                </p>
                {dest.highlights?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {dest.highlights.map((h, j) => (
                      <span
                        key={j}
                        className="text-xs px-2.5 py-1 bg-amber-50 border border-amber-100 text-amber-800 rounded-full font-[family-name:var(--font-inter)]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Itinerary */}
        {result.topItinerary && (
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-600 uppercase tracking-wide font-[family-name:var(--font-poppins)] mb-3">
              Day-by-Day Itinerary
            </p>
            <p className="text-sm text-slate-700 font-[family-name:var(--font-inter)] leading-relaxed whitespace-pre-line">
              {result.topItinerary}
            </p>
          </div>
        )}

        {/* Getting there */}
        {result.gettingThere && (
          <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Plane size={14} className="text-blue-600" />
              <p className="text-xs font-bold text-blue-700 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
                Getting There
              </p>
            </div>
            <p className="text-sm text-slate-700 font-[family-name:var(--font-inter)]">
              {result.gettingThere}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {result.packingEssentials?.length > 0 && (
            <div className="p-4 bg-white border border-slate-100 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Package size={14} className="text-blue-500" />
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
                  Pack This
                </p>
              </div>
              <ul className="space-y-1">
                {result.packingEssentials.map((item, i) => (
                  <li
                    key={i}
                    className="text-xs text-slate-600 font-[family-name:var(--font-inter)] flex gap-1.5"
                  >
                    <span className="text-amber-400 shrink-0">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.safetyTips?.length > 0 && (
            <div className="p-4 bg-white border border-slate-100 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <Shield size={14} className="text-green-500" />
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
                  Safety Tips
                </p>
              </div>
              <ul className="space-y-1">
                {result.safetyTips.map((tip, i) => (
                  <li
                    key={i}
                    className="text-xs text-slate-600 font-[family-name:var(--font-inter)] flex gap-1.5"
                  >
                    <span className="text-green-500 shrink-0">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.localFood?.length > 0 && (
            <div className="p-4 bg-white border border-slate-100 rounded-xl">
              <div className="flex items-center gap-2 mb-3">
                <UtensilsCrossed size={14} className="text-orange-500" />
                <p className="text-xs font-bold text-slate-600 uppercase tracking-wide font-[family-name:var(--font-poppins)]">
                  Must Eat
                </p>
              </div>
              <ul className="space-y-1">
                {result.localFood.map((food, i) => (
                  <li
                    key={i}
                    className="text-xs text-slate-600 font-[family-name:var(--font-inter)] flex gap-1.5"
                  >
                    <span className="text-orange-400 shrink-0">•</span>
                    {food}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 font-[family-name:var(--font-poppins)] mb-1.5">
            Where are you travelling from?
          </label>
          <input
            type="text"
            value={form.startingCity}
            onChange={(e) => update("startingCity", e.target.value)}
            placeholder="e.g. Lagos, Accra, Nairobi, Abuja…"
            className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm font-[family-name:var(--font-inter)] focus:outline-none focus:border-amber-400 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 font-[family-name:var(--font-poppins)] mb-1.5">
              Budget
            </label>
            <div className="relative">
              <select
                value={form.budget}
                onChange={(e) => update("budget", e.target.value)}
                className="w-full appearance-none px-4 py-3 border-2 border-slate-200 rounded-xl text-sm font-[family-name:var(--font-inter)] focus:outline-none focus:border-amber-400 transition-colors bg-white text-slate-700"
              >
                <option value="">Select budget</option>
                {BUDGETS.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 font-[family-name:var(--font-poppins)] mb-1.5">
              Duration
            </label>
            <div className="relative">
              <select
                value={form.duration}
                onChange={(e) => update("duration", e.target.value)}
                className="w-full appearance-none px-4 py-3 border-2 border-slate-200 rounded-xl text-sm font-[family-name:var(--font-inter)] focus:outline-none focus:border-amber-400 transition-colors bg-white text-slate-700"
              >
                <option value="">Select duration</option>
                {DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 font-[family-name:var(--font-poppins)] mb-2">
            Travel style
          </label>
          <div className="flex flex-wrap gap-2">
            {TRAVEL_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => update("travelType", t)}
                className={`px-3 py-1.5 rounded-full text-sm font-[family-name:var(--font-poppins)] border transition-colors ${
                  form.travelType === t
                    ? "bg-amber-400 border-amber-400 text-slate-900 font-semibold"
                    : "border-slate-200 text-slate-600 hover:border-amber-300 hover:text-amber-700"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 font-[family-name:var(--font-poppins)] mb-2">
            Travelling with
          </label>
          <div className="flex flex-wrap gap-2">
            {COMPANIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => update("companions", c)}
                className={`px-3 py-1.5 rounded-full text-sm font-[family-name:var(--font-poppins)] border transition-colors ${
                  form.companions === c
                    ? "bg-[#0F172A] border-[#0F172A] text-white font-semibold"
                    : "border-slate-200 text-slate-600 hover:border-slate-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-[family-name:var(--font-inter)]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !isValid}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-amber-400 text-slate-900 font-bold rounded-xl hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-[family-name:var(--font-poppins)]"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Planning your trip…
            </>
          ) : (
            <>
              <Plane size={16} />
              Plan My Trip
            </>
          )}
        </button>
      </form>
    </div>
  );
}
