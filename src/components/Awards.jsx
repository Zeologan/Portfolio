import { Trophy } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { AWARDS } from "../data/portfolioContent.js";
import { getExperience } from "../utils/experience.js";

export default function Awards() {
  const exp = getExperience();

  return (
    <section
      id="awards"
      className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 border-b border-white/5"
    >
      <Reveal>
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2C]">
            05 / Recognition &amp; Awards
          </span>
          <span className="font-mono text-xs text-[#9CA3AF]">
            3 Awards in {exp.decimalLabel}
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Awards &amp; Milestones
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {AWARDS.map((award, idx) => (
          <Reveal key={award.id} delay={idx * 0.06}>
            <article className="card-surface rounded-3xl overflow-hidden h-full flex flex-col justify-between hover:border-[#FF6B2C]/40 transition-colors">
              {award.image ? (
                <div className="relative aspect-[4/3] bg-[#0E0F12] overflow-hidden">
                  <img
                    src={award.image}
                    alt={`${award.title} — ${award.period}`}
                    width={720}
                    height={540}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#16181D] to-transparent"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-gradient-to-br from-[#FF6B2C]/15 via-[#16181D] to-[#0E0F12] flex flex-col items-center justify-center p-6 border-b border-white/5">
                  <div className="w-14 h-14 rounded-2xl bg-[#FF6B2C]/15 border border-[#FF6B2C]/40 flex items-center justify-center">
                    <Trophy className="w-7 h-7 text-[#FF6B2C]" aria-hidden="true" />
                  </div>
                  <span className="mt-3 font-mono text-xs uppercase tracking-widest text-[#FF6B2C]">
                    Monthly Recognition
                  </span>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF6B2C]">
                      {award.type}
                    </span>
                    <span className="font-mono text-xs text-[#9CA3AF]">
                      {award.period}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {award.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">
                    {award.summary}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
