import type { Metadata } from "next";
import CategoryPageTemplate from "@/components/article/CategoryPageTemplate";
import { getArticlesByCategory } from "@/data/mock-articles";
import { CATEGORY_MAP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Business",
  description: "Startups, investing, entrepreneurship, and building wealth on the continent.",
};

export default function BusinessPage() {
  return (
    <CategoryPageTemplate
      category={CATEGORY_MAP["business"]}
      articles={getArticlesByCategory("business")}
    />
  );
}
