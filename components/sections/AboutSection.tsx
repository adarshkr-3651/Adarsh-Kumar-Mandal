"use client";

import { PROFILE } from "@/data/profile";
import { GraduationCap, Briefcase, FolderGit2, Cpu, Sparkles, Layers, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export function AboutSection() {
  const statsMap: Record<string, React.ElementType> = {
    GraduationCap,
    Briefcase,
    FolderGit2,
    Cpu
  };

  const engineeringInterests = [
    { title: "MERN Stack Architecture", desc: "Building scalable single-page applications, REST APIs, microservices, and real-time Socket.io websockets." },
    { title: "AI & Machine Learning Systems", desc: "Implementing vector embeddings, TF-IDF cosine similarity text search, collaborative filtering, and PyTorch deep learning models." },
    { title: "FinTech & Data Analytics", desc: "Developing stock market educational analytics platforms, custom financial charting, and real-time data feeds." },
    { title: "Cloud & DevOps Infrastructure", desc: "Deploying microservices with Docker, Redis caching layer, CI/CD pipelines, and automated cloud workflows." }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>01. ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Architecting Robust Digital Systems & AI
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Combining computer science fundamentals with modern full-stack web frameworks and machine learning innovation.
          </p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PROFILE.stats.map((stat, idx) => {
            const Icon = statsMap[stat.iconName] || GraduationCap;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-card p-6 flex flex-col justify-between space-y-3 group hover:border-purple-500/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-purple-500 group-hover:text-cyan-500 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-black text-purple-600 dark:text-purple-400 font-mono">
                    {stat.value}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {stat.subtext}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Education & Focus Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Degree Card Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-500">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-semibold text-purple-600 dark:text-purple-300 uppercase tracking-wider">
                    Graduate • Class of {PROFILE.education.year}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {PROFILE.education.degree}
                  </h3>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--box-subtle-bg)] border border-[var(--badge-border)] space-y-1">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {PROFILE.education.college}
                </p>
                <p className="text-xs text-[var(--text-muted)] font-mono">
                  Affiliated with {PROFILE.education.university} • {PROFILE.socials.location}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {PROFILE.bioShort}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--badge-border)] flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-300 font-semibold">
                MERN Stack Engineer
              </span>
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-300 font-semibold">
                AI / Machine Learning
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-300 font-semibold">
                Cloud Systems
              </span>
            </div>
          </motion.div>

          {/* Core Engineering Focus Areas Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-card p-8 flex flex-col justify-between space-y-6"
          >
            <div>
              <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-500" />
                <span>Engineering Focus & Expertise</span>
              </h3>

              <div className="space-y-3">
                {engineeringInterests.map((interest, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] flex items-start gap-3 group hover:border-purple-500/40 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[var(--text-primary)] group-hover:text-purple-500 transition-colors">
                        {interest.title}
                      </h4>
                      <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                        {interest.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
