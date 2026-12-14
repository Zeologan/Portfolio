import { useState } from "react";
import { Check, Copy, FileDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { profile } from "../config/profile.js";
import { getExperience } from "../utils/experience.js";

export default function Contact({ onOpenChat }) {
  const exp = getExperience();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="relative max-w-6xl mx-auto px-5 md:px-8 pt-20 pb-12 md:pt-28 overflow-hidden"
    >
      <Reveal>
        <div className="card-surface rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2C]">
                05 / Contact
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                Let&apos;s build something practical.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#9CA3AF] max-w-xl leading-relaxed">
                Available for <span className="text-white">GenAI</span> &amp;{" "}
                <span className="text-white">Frontend</span> roles in Mumbai or
                Pune (Remote, Hybrid, or Onsite). Notice period:{" "}
                <span className="text-white">{profile.noticePeriod}</span>.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 bg-[#FF6B2C] hover:bg-[#ff7f47] text-[#0E0F12] font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-medium px-4 py-3 rounded-full transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#9CA3AF]" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#0E0F12] border border-white/10 hover:border-[#FF6B2C]/50 transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium text-white">
                  <Linkedin className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
                  LinkedIn
                </span>
                <span className="font-mono text-xs text-[#9CA3AF]">
                  /in/rohitratate
                </span>
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#0E0F12] border border-white/10 hover:border-[#FF6B2C]/50 transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium text-white">
                  <Github className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
                  GitHub
                </span>
                <span className="font-mono text-xs text-[#9CA3AF]">
                  /Zeologan
                </span>
              </a>

              <a
                href={profile.links.resumePdf}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#0E0F12] border border-white/10 hover:border-[#FF6B2C]/50 transition-colors"
              >
                <span className="inline-flex items-center gap-3 text-sm font-medium text-white">
                  <FileDown className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
                  Download Resume PDF
                </span>
                <span className="font-mono text-xs text-[#9CA3AF]">PDF</span>
              </a>

              <button
                type="button"
                onClick={onOpenChat}
                className="flex items-center justify-between p-4 rounded-2xl bg-[#FF6B2C]/10 border border-[#FF6B2C]/30 hover:bg-[#FF6B2C]/20 transition-colors cursor-pointer text-left"
              >
                <span className="inline-flex items-center gap-3 text-sm font-semibold text-white">
                  <Sparkles className="w-4 h-4 text-[#FF6B2C]" aria-hidden="true" />
                  Ask AI / Fit Checker
                </span>
                <span className="font-mono text-xs text-[#FF6B2C]">
                  Try it →
                </span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Bottom Meta Row + Ghosted Wordmark */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9CA3AF]">
        <span>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </span>
        <span className="font-mono">
          {exp.longLabel} experience (live from {profile.joinDate})
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mt-8 select-none overflow-hidden text-center"
      >
        <p className="font-display font-bold text-[12vw] sm:text-[110px] leading-[0.85] tracking-tighter text-white/[0.04] uppercase whitespace-nowrap">
          ROHIT RATATE
        </p>
      </div>
    </footer>
  );
}
