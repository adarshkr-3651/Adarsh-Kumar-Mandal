"use client";

import { PROFILE } from "@/data/profile";
import { LinkedinIcon, GithubIcon } from "@/components/ui/SocialIcons";
import { ArrowUp, Mail, Heart, Sparkles } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 relative z-10 bg-[var(--background)] border-t border-[var(--badge-border)] text-[var(--text-muted)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[var(--badge-border)]">
          {/* Brand Signature */}
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg font-bold text-[var(--text-primary)] tracking-tight">
              {PROFILE.name}
            </h3>
            <p className="text-xs font-mono text-purple-600 dark:text-purple-400">
              {PROFILE.roleTitle}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-500" />
            </a>

            <a
              href={PROFILE.socials.email}
              className="p-2.5 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4 text-cyan-500" />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--nav-pill-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)] hover:text-purple-500 transition-all group text-xs font-mono"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-purple-500 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Copyright & Tech Stack Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[var(--text-muted)] gap-4">
          <p>© {new Date().getFullYear()} Adarsh Kumar Mandal. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
            <span>Built with Next.js, TypeScript & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
