import { useState } from "react";
import { ChevronDown, Award, GraduationCap, Briefcase } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { profile } from "../config/profile.js";
import { getExperience } from "../utils/experience.js";
import { EXPERIENCE_BULLETS, RECRUITER_FAQ } from "../data/portfolioContent.js";

export default function Experience() {
  const exp = getExperience();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 border-b border-white/5"
    >
      <Reveal>
        <div className="flex items-center justify-between gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2C]">
            04 / Experience &amp; Education
          </span>
          <span className="font-mono text-xs text-[#9CA3AF]">
            Live Duration: {exp.longLabel}
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Where I&apos;ve Shipped
        </h2>
      </Reveal>

      {/* Experience Card */}
      <Reveal delay={0.05}>
        <div className="mt-10 card-surface rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FF6B2C]/10 border border-[#FF6B2C]/30 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5 text-[#FF6B2C]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {profile.roleTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#9CA3AF] mt-0.5">
                  {profile.employer}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-mono text-xs sm:text-sm text-white">
                Sept 2024 – Present
              </p>
              <p className="font-mono text-xs text-[#FF6B2C] mt-1">
                {exp.longLabel} ({exp.decimalLabel})
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-3 text-sm sm:text-base text-[#9CA3AF]">
            {EXPERIENCE_BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FF6B2C] shrink-0"
                />
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Education + Certification + Recruiter FAQ */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal delay={0.1} className="lg:col-span-5 flex flex-col gap-4">
          <div className="card-surface rounded-3xl p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-[#FF6B2C]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                Education · 2020 – 2023
              </p>
              <h4 className="font-display text-lg font-bold text-white mt-1">
                Bachelor&apos;s Degree, Computer Science
              </h4>
              <p className="text-sm text-[#9CA3AF] mt-0.5">
                Mumbai University · <span className="text-white font-medium">9.14 / 10 CGPI</span>
              </p>
            </div>
          </div>

          <div className="card-surface rounded-3xl p-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#10B981]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                Certification
              </p>
              <h4 className="font-display text-lg font-bold text-white mt-1">
                IBM Certificate in Python
              </h4>
            </div>
          </div>
        </Reveal>

        {/* Compact Recruiter FAQ Accordion (Sanvera-inspired) */}
        <Reveal delay={0.14} className="lg:col-span-7">
          <div className="card-surface rounded-3xl p-6 sm:p-7 h-full">
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF6B2C] mb-4">
              Recruiter Quick FAQ
            </p>
            <div className="divide-y divide-white/10">
              {RECRUITER_FAQ.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.q} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1.5 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-medium text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#9CA3AF] shrink-0 transition-transform ${
                          isOpen ? "rotate-180 text-[#FF6B2C]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-sm text-[#9CA3AF] leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
