import type { Metadata } from "next";
import CategoryPageTemplate from "@/components/article/CategoryPageTemplate";
import { getArticlesByCategory } from "@/data/mock-articles";
import { CATEGORY_MAP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Lifestyle",
  description: "Practical guides for career, wellness, productivity, and thriving as a modern African.",
};

export default function LifestylePage() {
  return (
    <CategoryPageTemplate
      category={CATEGORY_MAP["lifestyle"]}
      articles={getArticlesByCategory("lifestyle")}
    />
  );
}
