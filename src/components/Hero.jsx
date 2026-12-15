import { ArrowUpRight, FileDown, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "../config/profile.js";
import { getExperience } from "../utils/experience.js";

export default function Hero({ onOpenChat }) {
  const exp = getExperience();

  return (
    <section
      id="top"
      className="relative max-w-6xl mx-auto px-5 md:px-8 pt-28 pb-16 md:pt-36 md:pb-24 border-b border-white/5 overflow-hidden"
    >
      {/* Top Status + Role Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="flex flex-wrap items-center justify-between gap-4 mb-8"
      >
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#16181D] border border-white/10 text-xs font-mono text-[#F4F4F5]">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span>Open to GenAI &amp; Frontend Roles · {profile.noticePeriod}</span>
        </div>
        <span className="font-mono text-xs text-[#9CA3AF] tracking-wider uppercase">
          {profile.location}
        </span>
      </motion.div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#FF6B2C] mb-4">
            {profile.roleTitle} · {exp.decimalLabel} Experience
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-white">
            {profile.headline}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#9CA3AF] leading-relaxed max-w-xl">
            I&apos;m <span className="text-white font-medium">{profile.name}</span>—an{" "}
            {profile.roleTitle} with{" "}
            <span className="text-white font-medium">{exp.longLabel}</span> of
            hands-on experience building production React &amp; Angular interfaces
            and shipping LLM &amp; RAG features.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-[#FF6B2C] hover:bg-[#ff7f47] text-[#0E0F12] font-semibold text-sm px-5 py-3 rounded-full transition-colors"
            >
              <span>View Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={profile.links.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#16181D] hover:bg-white/10 border border-white/10 text-white font-medium text-sm px-5 py-3 rounded-full transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#9CA3AF] hover:text-white font-medium text-sm px-4 py-3 rounded-full transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </motion.div>

        {/* Framed Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[340px] sm:max-w-[360px]">
            <div className="relative rounded-3xl overflow-hidden card-surface p-2 shadow-2xl shadow-black/60">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#23262F] to-[#14161B] aspect-[4/5]">
                <img
                  src="/images/hero-portrait.jpg"
                  alt="Rohit Ratate portrait"
                  width={720}
                  height={900}
                  className="w-full h-full object-cover object-top contrast-[1.03] saturate-[0.95]"
                  loading="eager"
                  fetchPriority="high"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E0F12]/90 via-[#0E0F12]/30 to-transparent"
                />
              </div>
            </div>

            {/* Floating Glass Stack Chip (Dentora-inspired) */}
            <button
              type="button"
              onClick={onOpenChat}
              className="glass-pill absolute -bottom-4 left-4 right-4 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-left hover:border-[#FF6B2C]/50 transition-colors cursor-pointer group"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF6B2C]">
                  Interactive RAG Assistant
                </p>
                <p className="text-xs sm:text-sm font-medium text-white">
                  Ask about my skills, projects &amp; fit
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#FF6B2C] text-[#0E0F12] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Oversized Display Name (Dark Theme Portfolio-inspired) */}
      <div
        aria-hidden="true"
        className="mt-16 md:mt-20 pt-6 border-t border-white/5 select-none overflow-hidden"
      >
        <p className="font-display font-bold text-[12vw] sm:text-[10vw] lg:text-[116px] leading-[0.88] tracking-tighter text-white/[0.06] uppercase whitespace-nowrap">
          ROHIT RATATE
        </p>
      </div>
    </section>
  );
}
