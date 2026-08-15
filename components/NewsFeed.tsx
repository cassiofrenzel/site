"use client";

import { useState } from "react";
import type { NewsArticle } from "@/data/news";
import { NewsCard } from "./NewsCard";

const categories = ["Todas", "Clube", "Memória", "Patrimônio", "Arquivo"] as const;

export function NewsFeed({ articles }: { articles: NewsArticle[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("Todas");
  const visible = category === "Todas"
    ? articles
    : articles.filter((article) => article.category === category);

  return (
    <>
      <div className="filter-bar" aria-label="Filtrar notícias por categoria">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="news-listing" aria-live="polite">
        {visible.map((article) => (
          <NewsCard key={article.slug} article={article} />
        ))}
      </div>
    </>
  );
}
