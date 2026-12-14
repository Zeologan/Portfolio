import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Reveal from "./Reveal.jsx";
import CaseStudyModal from "./CaseStudyModal.jsx";
import { PROJECTS } from "../data/portfolioContent.js";

function StatusBadge({ status, tone }) {
  const styles =
    tone === "emerald"
      ? "bg-[#10B981]/10 text-[#10B981] border-[#10B981]/30"
      : "bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono ${styles}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          tone === "emerald" ? "bg-[#10B981]" : "bg-[#F59E0B]"
        }`}
      />
      {status}
    </span>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="work"
      className="relative max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28 border-b border-white/5 overflow-hidden"
    >
      {/* Watermarked Section Header (Dark Theme Portfolio-inspired) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none font-display font-bold text-[15vw] sm:text-[120px] leading-none tracking-tighter text-white/[0.03] uppercase -mb-6 sm:-mb-10"
      >
        PROJECTS
      </div>

      <Reveal>
        <div className="relative flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B2C]">
              03 / Selected Work &amp; Case Studies
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              What I&apos;ve Built
            </h2>
          </div>
          <p className="text-sm text-[#9CA3AF] max-w-md">
            Click any card to inspect the problem, architecture flow, tech
            stack, and what I&apos;d improve next.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.06}>
            <article
              className="card-surface rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between hover:border-[#FF6B2C]/40 transition-colors group"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs text-[#9CA3AF]">
                    {project.category}
                  </span>
                  <StatusBadge
                    status={project.status}
                    tone={project.statusTone}
                  />
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF6B2C] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#9CA3AF] leading-relaxed max-w-3xl">
                  {project.shortDesc}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#F4F4F5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#FF6B2C]">
                  {project.metric}
                </span>

                <div className="flex items-center gap-3">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="inline-flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      onClick={(e) => {
                        if (project.links.demoPlaceholder) {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs text-[#9CA3AF] hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {project.links.demoPlaceholder
                          ? "Demo URL (Soon)"
                          : "Live Demo"}
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/5 hover:bg-[#FF6B2C] hover:text-[#0E0F12] border border-white/10 px-3.5 py-2 rounded-full transition-colors cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
