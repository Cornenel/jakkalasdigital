"use client";

import { useState } from "react";
import Link from "next/link";
import { blogArticles, blogCategories, type BlogCategory } from "@/lib/seo/blog-articles";
import { cn } from "@/lib/utils";

export function BlogIndexClient() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | "All">("All");

  const filtered =
    activeCategory === "All"
      ? blogArticles
      : blogArticles.filter((a) => a.category === activeCategory);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Blog categories">
        <button
          role="tab"
          aria-selected={activeCategory === "All"}
          onClick={() => setActiveCategory("All")}
          className={cn(
            "px-4 py-2 rounded-full text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-blue",
            activeCategory === "All"
              ? "bg-nova-gradient text-white"
              : "glass text-muted-foreground hover:text-white"
          )}
        >
          All ({blogArticles.length})
        </button>
        {blogCategories.map((cat) => {
          const count = blogArticles.filter((a) => a.category === cat).length;
          if (count === 0) return null;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nova-blue",
                activeCategory === cat
                  ? "bg-nova-gradient text-white"
                  : "glass text-muted-foreground hover:text-white"
              )}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            href={`/blog/${article.slug}`}
            className="group glass-hover rounded-xl p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="text-xs text-nova-blue uppercase tracking-wider mb-2">
              {article.category}
            </span>
            <h2 className="text-lg font-semibold text-white group-hover:text-nova-blue transition-colors mb-2 line-clamp-2">
              {article.title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed flex-grow line-clamp-3">
              {article.excerpt}
            </p>
            <span className="text-xs text-muted-foreground/60 mt-4">
              {article.wordCount}+ words · {article.searchIntent}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
