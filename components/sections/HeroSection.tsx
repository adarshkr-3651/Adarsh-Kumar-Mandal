"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PROFILE } from "@/data/profile";
import { TerminalWidget } from "@/components/ui/TerminalWidget";
import { LinkedinIcon, GithubIcon } from "@/components/ui/SocialIcons";
import { FolderGit2, FileText, Mail, ArrowRight, Sparkles, Terminal, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % PROFILE.animatedTitles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen pt-32 sm:pt-36 lg:pt-40 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Developer Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--badge-bg-color)] border border-purple-500/30 text-xs font-mono backdrop-blur-md shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[var(--text-sec)]">BSc Computer Science (Hons.) Graduate</span>
              <span className="text-purple-500 font-semibold">• Open for Roles</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[var(--text-pri)] leading-tight">
                Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span>
              </h1>

              {/* Animated Rotating Subtitle */}
              <div className="h-10 sm:h-12 flex items-center text-xl sm:text-3xl font-bold font-mono">
                <span className="text-[var(--text-mut)] mr-2">&gt;</span>
                <motion.span
                  key={titleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="gradient-text-alt"
                >
                  {PROFILE.animatedTitles[titleIndex]}
                </motion.span>
                <span className="w-2.5 h-6 bg-cyan-400 animate-pulse ml-1 inline-block" />
              </div>
            </div>

            {/* Short Bio Intro */}
            <p className="text-base sm:text-lg text-[var(--text-sec)] leading-relaxed max-w-2xl font-sans">
              {PROFILE.bioShort}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-medium text-sm transition-all duration-300 shadow-xl shadow-purple-600/30 hover:scale-[1.02] active:scale-95"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--badge-bg-color)] hover:bg-purple-950/20 text-[var(--text-pri)] border border-[var(--badge-border-color)] hover:border-purple-500/50 font-medium text-sm transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-purple-500" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[var(--badge-bg-color)] hover:bg-purple-950/20 text-[var(--text-sec)] hover:text-[var(--text-pri)] border border-[var(--badge-border-color)] font-medium text-sm transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links & Quick Connect */}
            <div className="pt-4 flex items-center gap-4 border-t border-[var(--badge-border-color)]">
              <span className="text-xs font-mono text-[var(--text-mut)]">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[var(--badge-bg-color)] border border-[var(--badge-border-color)] text-[var(--text-sec)] hover:text-purple-500 hover:border-purple-500/50 transition-all group"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[var(--badge-bg-color)] border border-[var(--badge-border-color)] text-[var(--text-sec)] hover:text-purple-500 hover:border-purple-500/50 transition-all group"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                </a>

                <a
                  href={PROFILE.socials.email}
                  className="p-2.5 rounded-xl bg-[var(--badge-bg-color)] border border-[var(--badge-border-color)] text-[var(--text-sec)] hover:text-purple-500 hover:border-purple-500/50 transition-all group"
                  aria-label="Send Email"
                >
                  <Mail className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Image Showcase & Interactive Terminal Widget */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-6"
          >
            {/* Premium Profile Image Showcase Card */}
            <div className="relative group w-full max-w-sm flex justify-center lg:justify-end">
              {/* Outer Neon Gradient Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500 animate-pulse-glow" />

              {/* Card Container */}
              <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-[var(--card-color)] backdrop-blur-xl p-2 shadow-2xl shadow-purple-950/40 w-64 sm:w-72 lg:w-80">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-900">
                  <Image
                    src="/profile.jpg"
                    alt="Adarsh Kumar Mandal - Full Stack Developer & AI Engineer"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    priority
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                  {/* Floating Glass Status Badge Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-900/85 border border-slate-700/60 backdrop-blur-md space-y-0.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white tracking-tight">Adarsh Kumar Mandal</span>
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-purple-400">Founder @ Ascoryn Tech</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Terminal Widget */}
            <div className="w-full">
              <TerminalWidget />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
