import Link from "next/link";
import { X, Share2, Globe, Play } from "lucide-react";
import { CATEGORIES, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-slate-300 mt-16">
      {/* Gold divider */}
      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-300 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white">
                Africa<span className="text-amber-400">360</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-4 font-[family-name:var(--font-inter)]">
              {SITE_TAGLINE}
            </p>
            <p className="text-sm text-slate-500 font-[family-name:var(--font-inter)]">
              Africa's premier digital magazine — stories told through African eyes.
            </p>
            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {[
                { icon: X, href: "#", label: "X (Twitter)" },
                { icon: Share2, href: "#", label: "Facebook" },
                { icon: Globe, href: "#", label: "Instagram" },
                { icon: Play, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Categories columns */}
          <div>
            <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white uppercase tracking-wide mb-4">
              Sections
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="text-sm text-slate-400 hover:text-amber-400 transition-colors font-[family-name:var(--font-inter)]"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white uppercase tracking-wide mb-4">
              More
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.slice(4).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/${cat.slug}`}
                    className="text-sm text-slate-400 hover:text-amber-400 transition-colors font-[family-name:var(--font-inter)]"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/resources"
                  className="text-sm text-slate-400 hover:text-amber-400 transition-colors font-[family-name:var(--font-inter)]"
                >
                  Resource Center
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-slate-400 hover:text-amber-400 transition-colors font-[family-name:var(--font-inter)]"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter CTA */}
          <div>
            <h3 className="font-[family-name:var(--font-poppins)] text-sm font-semibold text-white uppercase tracking-wide mb-4">
              Newsletter
            </h3>
            <p className="text-sm text-slate-400 mb-4 font-[family-name:var(--font-inter)]">
              Africa's best stories, delivered weekly.
            </p>
            <Link
              href="/newsletter"
              className="inline-flex items-center px-5 py-2.5 bg-amber-400 text-slate-900 text-sm font-semibold rounded hover:bg-amber-300 transition-colors font-[family-name:var(--font-poppins)]"
            >
              Subscribe Free
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500 font-[family-name:var(--font-inter)]">
          <p>© {currentYear} {SITE_NAME}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-amber-400 transition-colors">
              Terms of Use
            </Link>
            <Link href="/advertise" className="hover:text-amber-400 transition-colors">
              Advertise
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
