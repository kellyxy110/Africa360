import type { Metadata } from "next";
import NewsletterSignup from "@/components/home/NewsletterSignup";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Newsletter",
  description: `Subscribe to ${SITE_NAME}'s weekly newsletter — Africa's best stories delivered every week.`,
};

export default function NewsletterPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900 mb-4">
          Africa360 Weekly
        </h1>
        <p className="text-lg text-slate-600 font-[family-name:var(--font-inter)]">
          Every week, we curate Africa's most important stories — football, technology,
          history, business, travel — and deliver them straight to your inbox.
        </p>
      </div>

      {/* What you get */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        {[
          { title: "Weekly Digest", desc: "Top 5 stories from across all categories" },
          { title: "Editor's Note", desc: "Personal insight from our Editor-in-Chief" },
          { title: "Heritage Feature", desc: "One deep-dive into African history each week" },
        ].map(({ title, desc }) => (
          <div key={title} className="p-5 bg-amber-50 border border-amber-100 rounded-xl">
            <h3 className="font-[family-name:var(--font-poppins)] font-bold text-slate-900 mb-1">
              {title}
            </h3>
            <p className="text-sm text-slate-600 font-[family-name:var(--font-inter)]">{desc}</p>
          </div>
        ))}
      </div>

      <NewsletterSignup />
    </div>
  );
}
