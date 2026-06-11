import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, CATEGORIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_NAME} — Africa's digital magazine covering football, technology, history, and modern life.`,
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="mb-12">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl font-bold text-slate-900 mb-4">
          About Africa360 Magazine
        </h1>
        <p className="text-xl text-amber-600 font-[family-name:var(--font-poppins)] font-semibold">
          {SITE_TAGLINE}
        </p>
      </div>

      <div className="prose-article space-y-8">
        {/* Mission */}
        <section>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900 mb-4">
            Our Mission
          </h2>
          <p className="text-slate-600 font-[family-name:var(--font-inter)] leading-relaxed">
            Africa360 exists to tell stories that inform, educate, inspire, and preserve knowledge.
            We explore African history, freedom movements, technology, football, travel, lifestyle,
            business, innovation, culture, and global affairs — while maintaining journalistic
            integrity and educational value.
          </p>
        </section>

        {/* What we are */}
        <section>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900 mb-4">
            What We Are
          </h2>
          <p className="text-slate-600 font-[family-name:var(--font-inter)] leading-relaxed mb-4">
            Africa360 is not a blog. It is a <strong>digital knowledge and media platform</strong> that
            combines modern lifestyle content (football, technology, travel, lifestyle) with a unique
            intellectual asset: African history, freedom movements, heritage documentation, and future
            development.
          </p>
          <p className="text-slate-600 font-[family-name:var(--font-inter)] leading-relaxed">
            This combination is deliberately difficult to replicate. It gives Africa360 a distinctive
            identity in an overcrowded media landscape — stories told through African eyes.
          </p>
        </section>

        {/* Values */}
        <section>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900 mb-6">
            Our Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { value: "Truth", desc: "Evidence-based reporting. Facts are verified before publication." },
              { value: "Context", desc: "Events explained beyond headlines. Every story has background." },
              { value: "Heritage", desc: "Preserving African stories that mainstream media ignores." },
              { value: "Innovation", desc: "Highlighting future opportunities for the continent." },
              { value: "Excellence", desc: "Every article is high-quality, structured, and complete." },
            ].map(({ value, desc }) => (
              <div key={value} className="p-5 bg-slate-50 rounded-xl border border-slate-100">
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-amber-600 mb-1">
                  {value}
                </h3>
                <p className="text-sm text-slate-600 font-[family-name:var(--font-inter)]">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Coverage */}
        <section>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-slate-900 mb-4">
            What We Cover
          </h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/${cat.slug}`}
                className="px-4 py-2 rounded-full text-sm font-medium font-[family-name:var(--font-poppins)] transition-opacity hover:opacity-80"
                style={{ backgroundColor: cat.color + "20", color: cat.color }}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0F172A] rounded-2xl p-8 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-white mb-3">
            Join the Community
          </h2>
          <p className="text-slate-400 font-[family-name:var(--font-inter)] mb-6">
            Subscribe to our weekly newsletter and never miss Africa's most important stories.
          </p>
          <Link
            href="/newsletter"
            className="inline-flex items-center px-6 py-3 bg-amber-400 text-slate-900 font-bold text-sm rounded-lg hover:bg-amber-300 transition-colors font-[family-name:var(--font-poppins)]"
          >
            Subscribe Free
          </Link>
        </section>
      </div>
    </div>
  );
}
