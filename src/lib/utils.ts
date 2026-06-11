import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatDateShort(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-NG", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function calculateReadTime(wordCount: number): number {
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    football: "#16A34A",
    technology: "#2563EB",
    lifestyle: "#9333EA",
    travel: "#EA580C",
    news: "#DC2626",
    business: "#0D9488",
    "freedom-heritage": "#F59E0B",
  };
  return colors[category] ?? "#6B7280";
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    football: "Football",
    technology: "Technology",
    lifestyle: "Lifestyle",
    travel: "Travel",
    news: "News",
    business: "Business",
    "freedom-heritage": "Freedom & Heritage",
  };
  return labels[category] ?? category;
}

export function isRecentArticle(publishedAt: string, days = 7): boolean {
  const articleDate = new Date(publishedAt);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return articleDate > cutoff;
}
