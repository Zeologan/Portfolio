import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { SKILL_GROUPS } from "../data/portfolioContent.js";

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_GROUPS[0].id);
  const activeGroup =
    SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 border-b border-white/5"
    >
      <Reveal>
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2C]">
            02 / Technical Skills
          </span>
          <span className="font-mono text-xs text-[#9CA3AF]">
            Interview-Verified Stack
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Core Capabilities
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Numbered Interactive List (Sanvera-inspired) */}
        <div className="lg:col-span-6 divide-y divide-white/10 border-y border-white/10">
          {SKILL_GROUPS.map((group) => {
            const isActive = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveId(group.id)}
                onMouseEnter={() => setActiveId(group.id)}
                aria-pressed={isActive}
                className="w-full py-5 px-2 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs transition-colors ${
                      isActive ? "text-[#FF6B2C]" : "text-[#9CA3AF]"
                    }`}
                  >
                    {group.index}
                  </span>
                  <span
                    className={`font-display text-xl sm:text-2xl font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[#9CA3AF] group-hover:text-white"
                    }`}
                  >
                    {group.title}
                  </span>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 transition-all ${
                    isActive
                      ? "text-[#FF6B2C] translate-x-0.5"
                      : "text-[#9CA3AF]/50 group-hover:text-white"
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right: Active Stack Detail Card */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="card-surface rounded-3xl p-6 sm:p-8 min-h-[270px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF6B2C]">
                  {activeGroup.index} · {activeGroup.title}
                </span>
                <span className="font-mono text-xs text-[#9CA3AF]">
                  {activeGroup.skills.length} tools
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                {activeGroup.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeGroup.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-[#F4F4F5]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
