"use client";

import { useState } from "react";
import { PROJECTS } from "@/data/projects";
import { Project } from "@/types/portfolio";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { ExternalLink, Sparkles, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "mern", label: "MERN Stack" },
    { id: "ai", label: "AI / Recommendation" }
  ];

  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>03. FEATURED WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Major Software & AI Projects
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base">
            Architected and engineered solutions in peer-to-peer commerce, financial education analytics, and semantic recommendation engines.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-mono font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30 scale-105"
                  : "bg-[var(--nav-pill-color)] border border-[var(--badge-border-color)] text-[var(--text-sec)] hover:text-purple-500"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="glass-card p-6 sm:p-8 flex flex-col justify-between cursor-pointer group hover:border-purple-500/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="space-y-4">
                {/* Header Badge & Action Icon */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-300 text-[11px] font-mono font-semibold">
                    {project.category.toUpperCase()} • FEATURED
                  </span>
                  <div className="p-2 rounded-full bg-[var(--nav-pill-color)] border border-[var(--badge-border-color)] text-[var(--text-sec)] group-hover:text-purple-500 group-hover:scale-110 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-purple-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Highlight callout box if available */}
                {project.highlight && (
                  <div className="p-3.5 rounded-xl bg-[var(--box-subtle-color)] border border-[var(--badge-border-color)] space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-300 font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>{project.highlight.title}</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] line-clamp-2">
                      {project.highlight.items[0]}
                    </p>
                  </div>
                )}

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.slice(0, 6).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-[var(--nav-pill-color)] border border-[var(--badge-border-color)] text-[11px] font-mono text-[var(--text-sec)]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 rounded-md bg-[var(--nav-pill-color)] text-[11px] font-mono text-[var(--text-mut)]">
                      +{project.technologies.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Footer Actions */}
              <div className="pt-6 mt-6 border-t border-[var(--badge-border-color)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                <span className="text-purple-600 dark:text-purple-400 group-hover:underline font-mono text-[11px]">
                  Click to inspect case study &rarr;
                </span>

                <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-[var(--nav-pill-color)] border border-[var(--badge-border-color)] text-[var(--text-sec)] hover:text-purple-500 transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-600 dark:text-purple-300 hover:text-purple-500 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
