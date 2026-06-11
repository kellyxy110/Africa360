"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, Sparkles, ChevronDown, FileText, Trophy, Map, BookOpen } from "lucide-react";
import { NAV_LINKS, SITE_NAME, SECONDARY_NAV, AI_TOOLS } from "@/lib/constants";

const AI_ICON_MAP = { FileText, Trophy, Map, BookOpen } as const;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAiOpen, setMobileAiOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A] shadow-md">
      {/* Top utility bar */}
      <div className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-8 text-xs text-slate-400">
          <span className="font-[family-name:var(--font-poppins)]">
            Stories. Culture. Innovation. Freedom.
          </span>
          <div className="hidden md:flex items-center gap-4">
            {SECONDARY_NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-amber-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white">
              Africa<span className="text-amber-400">360</span>
            </span>
            <span className="hidden ml-2 text-xs text-slate-400 font-[family-name:var(--font-poppins)] md:inline">
              Magazine
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800 rounded transition-colors font-[family-name:var(--font-poppins)]"
              >
                {link.label}
              </Link>
            ))}

            {/* AI Tools dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800 rounded transition-colors font-[family-name:var(--font-poppins)]">
                <Sparkles size={13} className="text-amber-400" />
                AI Tools
                <ChevronDown
                  size={13}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              {/* Dropdown panel — pt-2 bridges the gap so hover doesn't close early */}
              <div className="absolute top-full right-0 pt-2 hidden group-hover:block z-50 w-[460px]">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 p-3">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-[family-name:var(--font-poppins)] px-2 pb-2">
                    Powered by AI
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {AI_TOOLS.map((tool) => {
                      const Icon = AI_ICON_MAP[tool.icon as keyof typeof AI_ICON_MAP] ?? Sparkles;
                      return (
                        <Link
                          key={tool.id}
                          href={tool.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-amber-50 transition-colors group/item"
                        >
                          <div className="p-2 bg-amber-100 rounded-lg shrink-0 mt-0.5">
                            <Icon size={15} className="text-amber-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 font-[family-name:var(--font-poppins)] group-hover/item:text-amber-700 transition-colors leading-tight">
                              {tool.title}
                            </p>
                            <p className="text-xs text-slate-500 font-[family-name:var(--font-inter)] leading-relaxed mt-0.5">
                              {tool.description}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/search"
              className="p-2 text-slate-300 hover:text-amber-400 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </Link>
            <Link
              href="/newsletter"
              className="hidden md:inline-flex items-center px-4 py-2 bg-amber-400 text-slate-900 text-sm font-semibold rounded hover:bg-amber-300 transition-colors font-[family-name:var(--font-poppins)]"
            >
              Subscribe
            </Link>
            <button
              className="lg:hidden p-2 text-slate-300 hover:text-amber-400 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0F172A] border-t border-slate-700 px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-3 text-sm font-medium text-slate-300 hover:text-amber-400 hover:bg-slate-800 rounded transition-colors font-[family-name:var(--font-poppins)] border-b border-slate-800 last:border-0"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* AI Tools accordion */}
            <button
              className="flex items-center justify-between px-3 py-3 text-sm font-medium text-amber-400 hover:bg-slate-800 rounded transition-colors font-[family-name:var(--font-poppins)] border-b border-slate-800"
              onClick={() => setMobileAiOpen(!mobileAiOpen)}
            >
              <span className="flex items-center gap-2">
                <Sparkles size={14} />
                AI Tools
              </span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${mobileAiOpen ? "rotate-180" : ""}`}
              />
            </button>

            {mobileAiOpen && (
              <div className="ml-3 pl-3 border-l border-slate-700 flex flex-col gap-1 mb-1">
                {AI_TOOLS.map((tool) => {
                  const Icon = AI_ICON_MAP[tool.icon as keyof typeof AI_ICON_MAP] ?? Sparkles;
                  return (
                    <Link
                      key={tool.id}
                      href={tool.href}
                      className="flex items-center gap-2.5 px-2 py-2.5 text-sm text-slate-300 hover:text-amber-400 hover:bg-slate-800 rounded transition-colors font-[family-name:var(--font-poppins)]"
                      onClick={() => { setMobileOpen(false); setMobileAiOpen(false); }}
                    >
                      <Icon size={14} className="text-amber-400 shrink-0" />
                      {tool.title}
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="flex gap-2 pt-2">
              {SECONDARY_NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-slate-400 hover:text-amber-400 transition-colors font-[family-name:var(--font-poppins)]"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <Link
              href="/newsletter"
              className="mt-2 w-full text-center px-4 py-2 bg-amber-400 text-slate-900 text-sm font-semibold rounded hover:bg-amber-300 transition-colors font-[family-name:var(--font-poppins)]"
              onClick={() => setMobileOpen(false)}
            >
              Subscribe to Newsletter
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
