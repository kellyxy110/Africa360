import type { Metadata } from "next";
import CategoryPageTemplate from "@/components/article/CategoryPageTemplate";
import { getArticlesByCategory } from "@/data/mock-articles";
import { CATEGORY_MAP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Travel",
  description: "Destination guides, visa tips, and travel inspiration written by Africans, for Africans.",
};

export default function TravelPage() {
  return (
    <CategoryPageTemplate
      category={CATEGORY_MAP["travel"]}
      articles={getArticlesByCategory("travel")}
    />
  );
}
