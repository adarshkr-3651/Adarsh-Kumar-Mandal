"use client";

import { useEffect, useState } from "react";
import { Search, Sparkles, Code2, FolderGit2, User, Brain, GraduationCap, Mail, FileText, Moon, Sun, X, ArrowRight } from "lucide-react";

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export function CommandMenu({ isOpen, onClose, onOpenResume }: CommandMenuProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open menu
          const evt = new CustomEvent("open-command-menu");
          window.dispatchEvent(evt);
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (id: string) => {
    onClose();
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    {
      id: "about",
      label: "About Me & Education",
      subtext: "BSc CS Hons Herald College / Wolverhampton",
      icon: User,
      action: () => navigateTo("about")
    },
    {
      id: "skills",
      label: "Skills & Tech Matrix",
      subtext: "Frontend, Backend, AI/ML, Cloud, DB",
      icon: Code2,
      action: () => navigateTo("skills")
    },
    {
      id: "projects",
      label: "Featured Projects",
      subtext: "Dosro Bazar, Nepse Attire, AI Rec Engine",
      icon: FolderGit2,
      action: () => navigateTo("projects")
    },
    {
      id: "ai-research",
      label: "AI & Research Hub",
      subtext: "Machine Learning, NLP, TF-IDF Sandbox",
      icon: Brain,
      action: () => navigateTo("ai-research")
    },
    {
      id: "journey",
      label: "Journey & Future Goals",
      subtext: "Academic milestones & startup vision",
      icon: GraduationCap,
      action: () => navigateTo("journey")
    },
    {
      id: "contact",
      label: "Contact & Collaboration",
      subtext: "Send a message or reach out via Email",
      icon: Mail,
      action: () => navigateTo("contact")
    },
    {
      id: "resume",
      label: "View / Download CV",
      subtext: "Open complete printable resume",
      icon: FileText,
      action: () => {
        onClose();
        onOpenResume();
      }
    }
  ];

  const filteredItems = menuItems.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.subtext.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl shadow-purple-950/50 overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
          <Search className="w-5 h-5 text-purple-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search portfolio sections..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Menu Items List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-purple-950/40 hover:border-purple-500/30 border border-transparent transition-all group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-200 group-hover:text-white">
                        {item.label}
                      </p>
                      <p className="text-xs text-slate-400">{item.subtext}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              );
            })
          ) : (
            <div className="p-8 text-center text-slate-500 text-sm">
              No matching section found for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="px-4 py-2.5 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">ESC</span> to close
          </div>
          <div className="flex items-center gap-1 text-purple-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Adarsh Mandal Portfolio</span>
          </div>
        </div>
      </div>
    </div>
  );
}
