"use client";

import { useState } from "react";
import { BLOG_ARTICLES } from "@/data/blogs";
import { BlogArticle } from "@/types/portfolio";
import { BlogModal } from "@/components/ui/BlogModal";
import { BookOpen, Search, Calendar, Clock, ArrowRight, Tag, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function BlogSection() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const categories = [
    "All",
    "MERN Stack Development",
    "AI Engineering",
    "Machine Learning Experiments",
    "NEPSE Technology",
    "Cloud Computing"
  ];

  const filteredArticles = BLOG_ARTICLES.filter((article) => {
    const matchesCategory =
      selectedCategory === "All" || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog" className="py-24 relative z-10 bg-[var(--box-subtle-bg)] border-y border-[var(--badge-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>06. TECHNICAL WRITING & ARTICLES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Blog & Engineering Thoughts
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Writing about MERN stack architectures, AI recommendation algorithms, NEPSE fintech analytics, and cloud microservices.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          {/* Search Input Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by title, tag, or topic (e.g. Redis, MERN, NEPSE)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none focus:border-purple-500 transition-colors shadow-sm"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                    : "bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              onClick={() => setActiveArticle(article)}
              className="glass-card p-6 sm:p-8 flex flex-col justify-between cursor-pointer group hover:border-purple-500/50 transition-all duration-300 relative"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                  <span className="px-2.5 py-1 rounded-md bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-300 font-semibold">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-slate-500" /> {article.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-500" /> {article.readTime}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-purple-500 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {article.tags.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--text-secondary)]"
                    >
                      <Tag className="w-3 h-3 text-cyan-500" />
                      <span>{t}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--badge-border)] flex items-center justify-between text-xs text-purple-600 dark:text-purple-400 font-mono font-medium">
                <span>Read Article &rarr;</span>
                <BookOpen className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </div>
            </motion.article>
          ))}
        </div>

      </div>

      {/* Blog Article Reader Modal */}
      <BlogModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
      />
    </section>
  );
}
