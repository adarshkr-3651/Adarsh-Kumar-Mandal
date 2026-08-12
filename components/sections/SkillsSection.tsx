"use client";

import { useState } from "react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { LayoutGrid, Server, BrainCircuit, CloudLightning, Database, Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<number | "all">("all");

  const iconsMap: Record<string, React.ElementType> = {
    LayoutGrid,
    Server,
    BrainCircuit,
    CloudLightning,
    Database
  };

  const filteredCategories =
    activeTab === "all" ? SKILL_CATEGORIES : [SKILL_CATEGORIES[activeTab as number]];

  return (
    <section id="skills" className="py-24 relative z-10 bg-[var(--box-subtle-bg)] border-y border-[var(--badge-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>02. TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Tools, Languages & Technologies
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Categorized technical stack spanning full-stack web engineering, machine learning frameworks, databases, and cloud infrastructure.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
              activeTab === "all"
                ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                : "bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500"
            }`}
          >
            All Categories ({SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0)})
          </button>

          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = iconsMap[cat.iconName] || LayoutGrid;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  activeTab === idx
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                    : "bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((cat, idx) => {
            const Icon = iconsMap[cat.iconName] || LayoutGrid;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card p-6 flex flex-col justify-between space-y-6 relative group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-purple-500 group-hover:text-cyan-500 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--text-primary)]">
                        {cat.title}
                      </h3>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {cat.skills.length} core technologies
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[var(--text-muted)] mb-6 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                          skill.popular
                            ? "bg-purple-500/10 border-purple-500/30 text-purple-600 dark:text-purple-300 font-semibold"
                            : "bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)]"
                        }`}
                      >
                        <Check className="w-3 h-3 text-cyan-500" />
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--badge-border)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span>Domain Focus</span>
                  <span className="text-purple-500 font-semibold">Active Usage</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
