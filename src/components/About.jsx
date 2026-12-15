import { JOURNEY_STEPS } from "../data/portfolioContent.js";
import { getExperience } from "../utils/experience.js";
import Reveal from "./Reveal.jsx";

function StatTile({ value, label, sublabel }) {
  return (
    <div className="relative card-surface rounded-2xl p-6 flex flex-col justify-between min-h-[144px]">
      <span
        aria-hidden="true"
        className="font-mono text-sm text-[#FF6B2C] leading-none"
      >
        +
      </span>
      <div className="mt-4">
        <p className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {value}
        </p>
        <p className="mt-1 text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
          {label}
        </p>
        {sublabel && (
          <p className="mt-1 text-xs text-[#9CA3AF]/80">{sublabel}</p>
        )}
      </div>
    </div>
  );
}

export default function About() {
  const exp = getExperience();

  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 border-b border-white/5"
    >
      <Reveal>
        <div className="flex items-center justify-between gap-4 mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2C]">
            01 / About Me
          </span>
          <span className="font-mono text-xs text-[#9CA3AF]">
            Growth &amp; Direction
          </span>
        </div>

        {/* Two-tone editorial statement (Dentora-inspired) */}
        <h2 className="font-display text-2xl sm:text-4xl md:text-[42px] font-bold leading-[1.15] tracking-tight max-w-4xl">
          <span className="text-white">
            Frontend craft meets applied GenAI—
          </span>
          <span className="text-[#9CA3AF]">
            I keep upskilling across React, Angular, and LLM systems as product
            needs evolve.
          </span>
        </h2>
      </Reveal>

      {/* Bento Grid: Candid Photo + Story + + Corner-Marked Stat Tiles */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Reveal delay={0.05} className="lg:col-span-5">
          <div className="card-surface rounded-3xl overflow-hidden h-full min-h-[300px] relative group">
            <img
              src="/images/about-candid.jpg"
              alt="Rohit Ratate candid photo"
              width={800}
              height={533}
              className="w-full h-full object-cover object-[54%_22%] scale-[1.12] group-hover:scale-[1.15] transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0E0F12] via-[#0E0F12]/70 to-transparent">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF6B2C]">
                Mumbai · Open to Pune
              </p>
              <p className="text-sm text-white font-medium mt-0.5">
                Practical learner focused on shipping real AI features
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <Reveal delay={0.1}>
            <div className="card-surface rounded-3xl p-6 sm:p-8">
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                I started with <span className="text-white">Python &amp; Django</span>,
                moved into frontend engineering with{" "}
                <span className="text-white">React &amp; Angular</span>, and
                most recently shipped LLM-powered features inside production
                student portals. My next step is moving into full-time{" "}
                <span className="text-white">GenAI development</span>—building
                grounded RAG and agentic applications backed by clean UI.
              </p>

              {/* 4-Step Journey Strip */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {JOURNEY_STEPS.map((item) => (
                  <div key={item.step} className="flex gap-3">
                    <span className="font-mono text-xs text-[#FF6B2C] pt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#9CA3AF] mt-0.5 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatTile
                value={exp.compactLabel}
                label="Experience"
                sublabel={exp.longLabel}
              />
              <StatTile
                value="50+"
                label="UI Screens"
                sublabel="Angular & React"
              />
              <StatTile
                value="10k+"
                label="Platform Users"
                sublabel="7,000+ on ATS Checker"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
