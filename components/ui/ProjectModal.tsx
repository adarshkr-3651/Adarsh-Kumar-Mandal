"use client";

import { Project } from "@/types/portfolio";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { X, ExternalLink, CheckCircle2, Sparkles, Cpu, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 html-light:bg-slate-900/60 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl rounded-2xl bg-[var(--background)] border border-[var(--badge-border)] shadow-2xl overflow-hidden text-[var(--text-primary)] my-8 max-h-[90vh] flex flex-col"
        >
          {/* Modal Header */}
          <div className="relative p-6 sm:p-8 bg-gradient-to-r from-purple-950/40 via-slate-900 to-purple-950/40 html-light:from-purple-100 html-light:via-slate-50 html-light:to-purple-100 border-b border-[var(--badge-border)]">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-600 dark:text-purple-300 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Project Case Study</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
              {project.title}
            </h3>
            <p className="text-sm sm:text-base text-cyan-600 dark:text-cyan-300 font-medium">
              {project.subtitle}
            </p>
          </div>

          {/* Modal Content Scroll Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-[var(--text-secondary)] text-sm leading-relaxed">
            {/* Overview */}
            <div>
              <h4 className="text-xs font-mono font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-500" /> System Overview
              </h4>
              <p className="text-[var(--text-secondary)] leading-relaxed text-sm bg-[var(--nav-pill-bg)] p-4 rounded-xl border border-[var(--badge-border)]">
                {project.description}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-xs font-mono font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Core Platform Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[var(--nav-pill-bg)] border border-[var(--badge-border)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-[var(--text-primary)] text-xs">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Highlight (If applicable) */}
            {project.highlight && (
              <div className="p-5 rounded-xl bg-purple-500/10 border border-purple-500/30 space-y-3">
                <h4 className="text-sm font-semibold text-purple-600 dark:text-purple-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  {project.highlight.title}
                </h4>
                <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
                  {project.highlight.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies Used */}
            <div>
              <h4 className="text-xs font-mono font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-500" /> Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-primary)] font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 bg-[var(--background)] border-t border-[var(--badge-border)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-primary)] font-medium text-xs hover:border-purple-500/50 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-xs transition-colors shadow-lg shadow-purple-600/30"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo / App</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs font-medium"
            >
              Close Window
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
