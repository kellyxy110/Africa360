"use client";

import { useState } from "react";
import { Mail, CheckCircle } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // TODO: wire up to newsletter API route
    await new Promise((res) => setTimeout(res, 800));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <section className="bg-[#0F172A] rounded-2xl px-6 py-10 md:px-12 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-400/10 rounded-full mb-4">
          <Mail size={22} className="text-amber-400" />
        </div>
        <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-white mb-3">
          Africa's Best Stories, Weekly
        </h2>
        <p className="text-slate-400 font-[family-name:var(--font-inter)] mb-7">
          Join 1,000+ Africans who read Africa360 every week — football, technology,
          history, and the stories that matter.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 text-green-400 font-[family-name:var(--font-poppins)] font-semibold">
            <CheckCircle size={22} />
            You're subscribed! Check your email for a welcome message.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm font-[family-name:var(--font-inter)] focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-amber-400 text-slate-900 text-sm font-bold rounded-lg hover:bg-amber-300 transition-colors disabled:opacity-60 font-[family-name:var(--font-poppins)] whitespace-nowrap"
            >
              {loading ? "Subscribing…" : "Subscribe Free"}
            </button>
          </form>
        )}

        <p className="mt-4 text-xs text-slate-500 font-[family-name:var(--font-inter)]">
          No spam. Unsubscribe any time. We comply with GDPR & NDPR.
        </p>
      </div>
    </section>
  );
}
