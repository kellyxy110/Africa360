"use client";

import Link from "next/link";
import { Zap } from "lucide-react";

const TICKER_ITEMS = [
  { label: "Africa Cup of Nations 2027: Host Nation Confirmed", href: "/football" },
  { label: "Nigeria's GDP Surpasses $500 Billion Milestone", href: "/news" },
  { label: "Largest African Startup Raises $200M Series C", href: "/business" },
  { label: "Mansa Musa Exhibition Opens at British Museum", href: "/freedom-heritage" },
  { label: "African AI Startup Wins Global Innovation Award", href: "/technology" },
];

export default function BreakingNewsTicker() {
  const tickerText = TICKER_ITEMS.map((item) => item.label).join("   •   ");

  return (
    <div className="bg-amber-400 text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-3 h-9">
        <div className="flex-shrink-0 flex items-center gap-1.5 font-[family-name:var(--font-poppins)] font-bold text-xs uppercase tracking-wide border-r border-amber-500 pr-3 mr-1">
          <Zap size={13} fill="currentColor" />
          BREAKING
        </div>
        <div className="flex-1 overflow-hidden">
          <div className="ticker-animation text-sm font-medium font-[family-name:var(--font-poppins)]">
            {tickerText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{tickerText}
          </div>
        </div>
      </div>
    </div>
  );
}
