import { useEffect } from "react";
import { X, Github, ExternalLink, Lock } from "lucide-react";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#16181D] border border-white/10 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#FF6B2C]">
              {project.category} · {project.status}
            </p>
            <h3
              id="case-study-title"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#9CA3AF] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm sm:text-base text-[#9CA3AF]">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white mb-1.5">
              Problem
            </h4>
            <p className="leading-relaxed">{project.problem}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white mb-1.5">
              My Role
            </h4>
            <p className="leading-relaxed">{project.role}</p>
          </div>

          {/* 3-Step Architecture Flow Diagram */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-white mb-3">
              How It Works
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.flowSteps.map((step) => (
                <div
                  key={step.label}
                  className="rounded-2xl bg-[#0E0F12] border border-white/10 p-4"
                >
                  <p className="font-mono text-xs text-[#FF6B2C] font-medium">
                    {step.label}
                  </p>
                  <p className="mt-1.5 text-xs text-[#9CA3AF] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#0E0F12] border border-white/10 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#10B981] mb-1.5">
                Outcome / Status
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed">
                {project.impact}
              </p>
            </div>
            <div className="rounded-2xl bg-[#0E0F12] border border-white/10 p-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-1.5">
                What I&apos;d Improve Next
              </h4>
              <p className="text-xs sm:text-sm leading-relaxed">
                {project.improveNext}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-xs text-white"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {project.links.note && (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                  <Lock className="w-3.5 h-3.5 text-[#FF6B2C]" aria-hidden="true" />
                  {project.links.note}
                </span>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 rounded-full"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {project.links.demo && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF6B2C] border border-[#FF6B2C]/30 px-3 py-2 rounded-full">
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {project.links.demoPlaceholder
                      ? "Demo URL (Placeholder)"
                      : "Live Demo"}
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
