import { useState } from "react";
import { Sparkles, FileDown, Menu, X } from "lucide-react";
import { profile } from "../config/profile.js";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Awards", href: "#awards" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenChat }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 flex flex-col items-center pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="glass-pill pointer-events-auto flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full shadow-lg shadow-black/40 max-w-full"
      >
        <a
          href="#top"
          className="font-display font-bold text-sm tracking-tight px-3 py-1.5 text-white hover:text-[#FF6B2C] transition-colors shrink-0"
        >
          RR<span className="text-[#FF6B2C]">.</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[#9CA3AF] hover:text-white px-3 py-1.5 rounded-full hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5 pl-1 sm:pl-2">
          <a
            href={profile.links.resumePdf}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F4F4F5] bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-full transition-colors shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={onOpenChat}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#FF6B2C] hover:bg-[#ff7f47] text-[#0E0F12] px-3.5 py-1.5 rounded-full transition-colors cursor-pointer shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden p-1.5 rounded-full text-[#9CA3AF] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden glass-pill pointer-events-auto mt-2 w-56 rounded-2xl p-2 shadow-xl shadow-black/50 flex flex-col gap-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#F4F4F5] hover:text-[#FF6B2C] hover:bg-white/5 px-3 py-2 rounded-xl transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
