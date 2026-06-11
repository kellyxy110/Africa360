import type { Metadata } from "next";
import CategoryPageTemplate from "@/components/article/CategoryPageTemplate";
import { getArticlesByCategory } from "@/data/mock-articles";
import { CATEGORY_MAP } from "@/lib/constants";

export const metadata: Metadata = {
  title: "News",
  description: "Contextual African news — not just headlines, but meaning and analysis.",
};

export default function NewsPage() {
  return (
    <CategoryPageTemplate
      category={CATEGORY_MAP["news"]}
      articles={getArticlesByCategory("news")}
    />
  );
}
