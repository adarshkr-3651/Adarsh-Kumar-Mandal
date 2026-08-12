"use client";

import { useState } from "react";
import { AI_RESEARCH_TOPICS } from "@/data/aiResearch";
import { Brain, MessageSquareCode, Eye, Sparkles, Binary, CheckCircle2, Calculator, Play } from "lucide-react";
import { motion } from "framer-motion";

export function AIResearchSection() {
  // Live TF-IDF Cosine Similarity Sandbox State
  const [doc1, setDoc1] = useState("MERN stack web application with real time bidding system");
  const [doc2, setDoc2] = useState("Full stack web development with Node.js and React bidding engine");
  const [similarityScore, setSimilarityScore] = useState<number | null>(null);

  const calculateSimilarity = () => {
    const tokenize = (text: string) =>
      text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter((w) => w.length > 2);

    const tokens1 = tokenize(doc1);
    const tokens2 = tokenize(doc2);

    const vocab = Array.from(new Set([...tokens1, ...tokens2]));
    if (vocab.length === 0) {
      setSimilarityScore(0);
      return;
    }

    const freq1 = vocab.map((w) => tokens1.filter((t) => t === w).length);
    const freq2 = vocab.map((w) => tokens2.filter((t) => t === w).length);

    const dotProduct = freq1.reduce((sum, val, i) => sum + val * freq2[i], 0);
    const mag1 = Math.sqrt(freq1.reduce((sum, val) => sum + val * val, 0));
    const mag2 = Math.sqrt(freq2.reduce((sum, val) => sum + val * val, 0));

    const score = mag1 && mag2 ? (dotProduct / (mag1 * mag2)) * 100 : 0;
    setSimilarityScore(Math.round(score * 10) / 10);
  };

  const iconsMap: Record<string, React.ElementType> = {
    Brain,
    MessageSquareCode,
    Eye
  };

  return (
    <section id="ai-research" className="py-24 relative z-10 bg-[var(--box-subtle-bg)] border-y border-[var(--badge-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>04. AI & RESEARCH FOCUS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Artificial Intelligence & Machine Learning
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Exploring intelligent algorithms, deep learning neural networks, NLP pipelines, and computer vision models.
          </p>
        </div>

        {/* 3 Domain Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {AI_RESEARCH_TOPICS.map((topic, idx) => {
            const Icon = iconsMap[topic.icon] || Brain;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card p-6 space-y-4 group hover:border-purple-500/40 transition-all"
              >
                <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 w-fit group-hover:text-cyan-500 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  {topic.category}
                </h3>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {topic.description}
                </p>

                <div className="space-y-2 pt-2">
                  {topic.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live TF-IDF Cosine Similarity Sandbox Widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 rounded-2xl border border-purple-500/30 relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-[var(--badge-border)] gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 text-xs font-mono mb-2">
                <Calculator className="w-3.5 h-3.5" />
                <span>INTERACTIVE ALGORITHM SANDBOX</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                Live TF-IDF Cosine Similarity Calculator
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Test the vector similarity logic powering the Dosro Bazar hybrid recommendation system right here in your browser.
              </p>
            </div>

            <button
              onClick={calculateSimilarity}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs font-mono shadow-lg shadow-purple-600/30 transition-all shrink-0"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Compute Cosine Vector Score</span>
            </button>
          </div>

          {/* Text Input Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 mb-6">
            <div className="space-y-2">
              <label className="text-xs font-mono text-[var(--text-muted)]">Listing / Target Query 1:</label>
              <textarea
                rows={3}
                value={doc1}
                onChange={(e) => setDoc1(e.target.value)}
                className="w-full p-3 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-[var(--text-muted)]">Candidate Item Text 2:</label>
              <textarea
                rows={3}
                value={doc2}
                onChange={(e) => setDoc2(e.target.value)}
                className="w-full p-3 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          {/* Similarity Metric Output Bar */}
          {similarityScore !== null && (
            <div className="p-4 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
              <div className="flex items-center gap-3">
                <Binary className="w-5 h-5 text-cyan-500" />
                <span className="text-xs text-[var(--text-secondary)]">Similarity Match Output:</span>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="flex-1 sm:w-48 bg-[var(--box-subtle-bg)] rounded-full h-3 overflow-hidden border border-[var(--badge-border)]">
                  <div
                    className="bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 h-full transition-all duration-500"
                    style={{ width: `${similarityScore}%` }}
                  />
                </div>
                <span className="text-lg font-bold text-cyan-600 dark:text-cyan-300 shrink-0">
                  {similarityScore}%
                </span>
              </div>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
