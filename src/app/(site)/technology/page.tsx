import type { Metadata } from "next";
import CategoryPageTemplate from "@/components/article/CategoryPageTemplate";
import { getArticlesByCategory } from "@/data/mock-articles";
import { CATEGORY_MAP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Technology",
  description: "AI, startups, gadgets, and the digital revolution reshaping Africa.",
};

export default function TechnologyPage() {
  return (
    <CategoryPageTemplate
      category={CATEGORY_MAP["technology"]}
      articles={getArticlesByCategory("technology")}
    />
  );
}
