"use client";

import { JOURNEY_MILESTONES } from "@/data/journey";
import { GraduationCap, Briefcase, Rocket, Sparkles, Calendar, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function JourneySection() {
  return (
    <section id="journey" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>05. JOURNEY & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Academic & Developer Timeline
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Chronological roadmap highlighting academic achievements, full-stack project milestones, and future startup aspirations.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Gradient Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400 transform -translate-x-1/2 opacity-30" />

          <div className="space-y-12">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot Badge */}
                  <div className="absolute left-4 sm:left-1/2 top-0 transform -translate-x-1/2 z-10 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[var(--background)] border-2 border-purple-500 flex items-center justify-center text-purple-500 shadow-xl">
                      {item.isFuture ? (
                        <Rocket className="w-5 h-5 text-amber-500 animate-bounce" />
                      ) : idx === 0 ? (
                        <GraduationCap className="w-5 h-5 text-purple-500" />
                      ) : (
                        <Briefcase className="w-5 h-5 text-cyan-500" />
                      )}
                    </div>
                  </div>

                  {/* Card Content Box */}
                  <div className={`w-full sm:w-[45%] pl-12 sm:pl-0 ${isEven ? "sm:pr-12 text-left" : "sm:pl-12 text-left"}`}>
                    <div className={`glass-card p-6 sm:p-8 space-y-4 ${item.isFuture ? "border-amber-500/40 bg-amber-500/10" : ""}`}>
                      
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-mono font-semibold text-purple-600 dark:text-purple-300">
                          {item.year}
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-muted)]">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            <span>{item.location}</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400 mt-1">
                            {item.subtitle}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.description.map((desc, dIdx) => (
                          <p key={dIdx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0 mt-2" />
                            <span>{desc}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Future Goal Callout Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-8 rounded-2xl glass-card border border-purple-500/40 bg-gradient-to-r from-purple-950/30 via-slate-900 to-blue-950/30 html-light:from-purple-50 html-light:via-white html-light:to-blue-50 text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-300 text-xs font-mono">
            <Rocket className="w-4 h-4" />
            <span>VISION & FUTURE GOAL</span>
          </div>
          <blockquote className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] italic tracking-tight">
            &quot;Building impactful technology products and exploring AI-driven startups.&quot;
          </blockquote>
          <p className="text-xs text-[var(--text-muted)] max-w-xl mx-auto">
            Leveraging computer science rigor, hybrid machine learning algorithms, and modern full-stack architectures to solve real-world problems.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
