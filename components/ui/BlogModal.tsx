"use client";

import { BlogArticle } from "@/types/portfolio";
import { X, Calendar, Clock, Tag, BookOpen, Share2 } from "lucide-react";
import { useState } from "react";

interface BlogModalProps {
  article: BlogArticle | null;
  onClose: () => void;
}

export function BlogModal({ article, onClose }: BlogModalProps) {
  const [copied, setCopied] = useState(false);

  if (!article) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 html-light:bg-slate-900/60 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[var(--background)] border border-[var(--badge-border)] shadow-2xl overflow-hidden text-[var(--text-primary)] my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Article Modal Header */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-br from-purple-950/30 via-slate-900 to-purple-950/30 html-light:from-purple-100 html-light:via-slate-50 html-light:to-purple-100 border-b border-[var(--badge-border)]">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-muted)] mb-3">
            <span className="px-2.5 py-1 rounded-md bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30 font-semibold">
              {article.category}
            </span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" /> {article.date}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" /> {article.readTime}</span>
          </div>

          <h2 className="text-xl sm:text-3xl font-bold text-[var(--text-primary)] leading-tight">
            {article.title}
          </h2>
        </div>

        {/* Article Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 flex-1 text-[var(--text-secondary)] text-sm leading-relaxed whitespace-pre-line font-sans">
          <p className="text-base text-purple-600 dark:text-purple-200 font-medium italic border-l-2 border-purple-500 pl-4 py-1 bg-purple-500/10 rounded-r-lg">
            &quot;{article.excerpt}&quot;
          </p>

          <div className="space-y-4 pt-2">
            {article.content}
          </div>

          <div className="pt-6 border-t border-[var(--badge-border)] flex flex-wrap gap-2">
            {article.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] text-xs font-mono"
              >
                <Tag className="w-3 h-3 text-cyan-500" />
                <span>{tag}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-[var(--background)] border-t border-[var(--badge-border)] flex items-center justify-between">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs text-[var(--text-secondary)] font-medium hover:border-purple-500/40 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-purple-500" />
            <span>{copied ? "Link Copied!" : "Share Article"}</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-colors"
          >
            Done Reading
          </button>
        </div>
      </div>
    </div>
  );
}
