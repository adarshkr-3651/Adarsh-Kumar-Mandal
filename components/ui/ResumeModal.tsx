"use client";

import { PROFILE } from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PROJECTS } from "@/data/projects";
import { X, Download, Printer, GraduationCap, Briefcase, Code2, Mail, Phone, MapPin, Globe } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl shadow-purple-950/50 overflow-hidden text-slate-100 my-8 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-purple-400" />
            <h3 className="font-semibold text-sm text-slate-200">
              Curriculum Vitae — {PROFILE.name}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <a
              href="/Adarsh_Kumar_Mandal_CV.pdf"
              download="Adarsh_Kumar_Mandal_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-xs font-medium text-white transition-colors shadow-md shadow-purple-600/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Canvas */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-1 text-slate-300 font-sans text-sm print:text-black print:bg-white">
          {/* Resume Header */}
          <div className="border-b border-slate-800 pb-6 space-y-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {PROFILE.name}
            </h1>
            <p className="text-purple-400 font-medium text-sm">
              {PROFILE.roleTitle}
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-500" /> Kathmandu, Nepal</span>
              <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-slate-500" /> {PROFILE.socials.rawEmail}</span>
              <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-slate-500" /> github.com/adarshmandal</span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider mb-2">
              Professional Profile
            </h2>
            <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">
              {PROFILE.bioShort}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h2>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-white text-sm">
                  {PROFILE.education.degree}
                </h3>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-0.5 rounded-full border border-cyan-800/50">
                  Graduated {PROFILE.education.year}
                </span>
              </div>
              <p className="text-xs text-purple-300 font-medium">
                {PROFILE.education.college} — Affiliated with {PROFILE.education.university}
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Curriculum emphasis on Data Structures & Algorithms, Full-Stack Web Architecture, Machine Learning, Cloud Systems, and Database Engineering.
              </p>
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Featured Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-semibold text-white text-sm">
                      {proj.title} <span className="text-xs font-normal text-slate-400">({proj.subtitle})</span>
                    </h3>
                    <span className="text-[11px] font-mono text-slate-500">MERN / AI / Cloud</span>
                  </div>
                  <p className="text-xs text-slate-300">{proj.description}</p>
                  {proj.highlight && (
                    <p className="text-xs text-purple-300 bg-purple-950/30 p-2 rounded-lg border border-purple-900/40">
                      <strong>Highlight:</strong> {proj.highlight.title} ({proj.highlight.items[0]})
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {proj.technologies.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Matrix */}
          <div>
            <h2 className="text-xs font-mono font-semibold text-purple-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4" /> Technical Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-950/40 border border-slate-800/60">
                  <span className="text-cyan-300 font-semibold">{cat.title}:</span>
                  <p className="text-slate-400 mt-1 text-[11px]">
                    {cat.skills.map((s) => s.name).join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
