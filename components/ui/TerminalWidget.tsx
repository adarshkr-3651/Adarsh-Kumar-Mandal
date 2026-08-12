"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, X, RotateCcw } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PROJECTS } from "@/data/projects";

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
}

export function TerminalWidget() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: "welcome",
      command: "welcome",
      output: (
        <div className="text-slate-300 space-y-1">
          <p className="text-purple-400 font-semibold">
            🚀 Adarsh Kumar Mandal Portfolio Shell [v2.6.0-stable]
          </p>
          <p className="text-xs text-slate-400">
            Type <span className="text-cyan-400 font-mono">help</span> to view available interactive CLI commands.
          </p>
        </div>
      )
    }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let outputNode: React.ReactNode;

    switch (trimmed) {
      case "help":
        outputNode = (
          <div className="space-y-1.5 text-xs text-slate-300">
            <p className="text-purple-300 font-semibold">Available Shell Commands:</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-400 font-mono">
              <div><span className="text-cyan-400">about</span> - Brief biography & degree info</div>
              <div><span className="text-cyan-400">skills</span> - High-level tech stack matrix</div>
              <div><span className="text-cyan-400">projects</span> - View major featured projects</div>
              <div><span className="text-cyan-400">education</span> - University degree details</div>
              <div><span className="text-cyan-400">contact</span> - Reach out via Email or LinkedIn</div>
              <div><span className="text-cyan-400">whoami</span> - Identity check</div>
              <div><span className="text-cyan-400">clear</span> - Reset terminal output</div>
              <div><span className="text-cyan-400">sudo</span> - Root access prompt</div>
            </div>
          </div>
        );
        break;

      case "about":
        outputNode = (
          <div className="text-xs text-slate-300 space-y-1 font-sans">
            <p className="text-purple-300 font-semibold">{PROFILE.name} — {PROFILE.roleTitle}</p>
            <p className="text-slate-400">{PROFILE.bioShort}</p>
          </div>
        );
        break;

      case "education":
        outputNode = (
          <div className="text-xs text-slate-300 space-y-1 font-mono">
            <p className="text-cyan-300 font-semibold">🎓 {PROFILE.education.degree}</p>
            <p className="text-slate-400">Institution: {PROFILE.education.college}</p>
            <p className="text-slate-400">Affiliation: {PROFILE.education.university}</p>
            <p className="text-emerald-400">Status: {PROFILE.education.status} ({PROFILE.education.year})</p>
          </div>
        );
        break;

      case "skills":
        outputNode = (
          <div className="text-xs space-y-2 font-mono">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div key={idx}>
                <span className="text-purple-400 font-semibold">{cat.title}:</span>{" "}
                <span className="text-slate-300">
                  {cat.skills.map((s) => s.name).join(", ")}
                </span>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        outputNode = (
          <div className="text-xs space-y-2 font-mono">
            {PROJECTS.map((p, idx) => (
              <div key={idx} className="border-l-2 border-purple-500/50 pl-2">
                <p className="text-cyan-300 font-semibold">{idx + 1}. {p.title} <span className="text-slate-500">({p.subtitle})</span></p>
                <p className="text-slate-400 text-[11px]">{p.description}</p>
                <p className="text-emerald-400 text-[11px]">Stack: {p.technologies.slice(0, 5).join(" • ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "contact":
        outputNode = (
          <div className="text-xs text-slate-300 space-y-1 font-mono">
            <p className="text-purple-300 font-semibold">📬 Get in touch:</p>
            <p>Email: <a href={PROFILE.socials.email} className="text-cyan-400 underline">{PROFILE.socials.rawEmail}</a></p>
            <p>GitHub: <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{PROFILE.socials.github}</a></p>
            <p>LinkedIn: <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{PROFILE.socials.linkedin}</a></p>
          </div>
        );
        break;

      case "whoami":
        outputNode = (
          <p className="text-xs text-emerald-400 font-mono">
            guest@adarsh-mandal-portfolio (Permission granted: Read-only Explorer)
          </p>
        );
        break;

      case "sudo":
        outputNode = (
          <p className="text-xs text-rose-400 font-mono">
            [ACCESS DENIED] Nice try! Root privileges are reserved for Adarsh Mandal to build cool AI & Web apps. 🚀
          </p>
        );
        break;

      default:
        outputNode = (
          <p className="text-xs text-rose-400 font-mono">
            Command not recognized: &quot;{trimmed}&quot;. Type <span className="text-cyan-400">help</span> for command list.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(7),
        command: cmdStr,
        output: outputNode
      }
    ]);
    setInput("");
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/90 border border-slate-800 shadow-2xl shadow-purple-950/20 overflow-hidden text-slate-200 backdrop-blur-md">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono ml-3">
            <TerminalIcon className="w-3.5 h-3.5 text-purple-400" />
            <span>adarsh@mandal-dev:~ (zsh)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleCommand("clear")}
            title="Clear Terminal"
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal Content Body */}
      <div className="p-4 font-mono text-xs max-h-72 overflow-y-auto space-y-3">
        {history.map((item) => (
          <div key={item.id} className="space-y-1.5">
            {item.command !== "welcome" && (
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-emerald-400">adarsh@dev:~$</span>
                <span className="text-slate-200">{item.command}</span>
              </div>
            )}
            <div>{item.output}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Terminal Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(input);
        }}
        className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/50 border-t border-slate-800/80"
      >
        <span className="text-emerald-400 font-mono text-xs">adarsh@dev:~$</span>
        <input
          type="text"
          suppressHydrationWarning
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help', 'skills', 'projects', 'about'..."
          className="flex-1 bg-transparent text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          className="p-1 text-slate-400 hover:text-purple-400 transition-colors"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Quick Action Chips */}
      <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-900 flex flex-wrap gap-1.5">
        {["help", "about", "skills", "projects", "education", "contact"].map((cmd) => (
          <button
            key={cmd}
            onClick={() => handleCommand(cmd)}
            className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
          >
            ${cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
