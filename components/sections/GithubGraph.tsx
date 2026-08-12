"use client";

import { GitCommit, Flame } from "lucide-react";

export function GithubGraph() {
  // Generate sample contribution matrix (52 weeks x 7 days)
  const weeks = 52;
  const daysPerWeek = 7;

  // 100% deterministic contribution level calculator (prevents SSR/Client hydration mismatch)
  const getContributionLevel = (week: number, day: number) => {
    const hash = (week * 37 + day * 17 + (week ^ day) * 11) % 100;
    const val = (Math.sin(week * 0.4 + day * 0.7) + 1) * 2.2 + (hash / 50);
    if (val > 4.2) return "bg-purple-500 border-purple-400";
    if (val > 3.2) return "bg-purple-600 border-purple-500";
    if (val > 2.2) return "bg-purple-800 border-purple-700";
    if (val > 1.2) return "bg-purple-950 border-purple-900";
    return "bg-[var(--box-subtle-bg)] border-[var(--badge-border)]";
  };

  const topLanguages = [
    { name: "TypeScript / JavaScript", percent: 48, color: "bg-purple-500" },
    { name: "Python (AI/ML)", percent: 28, color: "bg-cyan-400" },
    { name: "HTML & CSS / Tailwind", percent: 14, color: "bg-blue-500" },
    { name: "Shell & Docker / SQL", percent: 10, color: "bg-amber-400" }
  ];

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card p-6 sm:p-8 border border-[var(--badge-border)]">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-[var(--badge-border)] gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-500">
                <GitCommit className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                  GitHub Open Source Activity & Commit Heatmap
                </h3>
                <p className="text-xs font-mono text-[var(--text-muted)]">
                  Continuous development activity & code frequency over the past year
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[var(--text-secondary)] bg-[var(--nav-pill-bg)] px-3.5 py-2 rounded-xl border border-[var(--badge-border)]">
              <div className="flex items-center gap-1.5 text-amber-500">
                <Flame className="w-4 h-4 fill-amber-500" />
                <span>284 Day Streak</span>
              </div>
              <span className="text-[var(--text-muted)]">|</span>
              <div className="flex items-center gap-1.5 text-emerald-500">
                <GitCommit className="w-4 h-4" />
                <span>1,420+ Commits</span>
              </div>
            </div>
          </div>

          {/* Grid Contribution Cells */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[700px]">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 w-max mx-auto">
                {Array.from({ length: weeks }).map((_, wIdx) =>
                  Array.from({ length: daysPerWeek }).map((_, dIdx) => (
                    <div
                      key={`${wIdx}-${dIdx}`}
                      className={`w-3 h-3 rounded-[3px] border ${getContributionLevel(wIdx, dIdx)} transition-transform hover:scale-125`}
                      title={`Activity on Week ${wIdx + 1}, Day ${dIdx + 1}`}
                    />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Bottom Language Stats Breakdown */}
          <div className="pt-6 border-t border-[var(--badge-border)] grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            <div className="space-y-2">
              <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">
                Primary Language Distribution
              </span>
              <div className="h-3 w-full rounded-full bg-[var(--nav-pill-bg)] overflow-hidden flex border border-[var(--badge-border)]">
                {topLanguages.map((lang, idx) => (
                  <div
                    key={idx}
                    className={`${lang.color} h-full`}
                    style={{ width: `${lang.percent}%` }}
                    title={`${lang.name}: ${lang.percent}%`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs font-mono">
              {topLanguages.map((lang, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${lang.color}`} />
                  <span className="text-[var(--text-secondary)]">{lang.name}</span>
                  <span className="text-[var(--text-muted)]">({lang.percent}%)</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
