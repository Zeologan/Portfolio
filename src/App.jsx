import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import CursorGlow from "./components/CursorGlow.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Awards from "./components/Awards.jsx";
import Contact from "./components/Contact.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import { profile } from "./config/profile.js";
import { getExperience } from "./utils/experience.js";

export default function App() {
  const exp = getExperience();
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        `${profile.name} — ${profile.roleTitle} with ${exp.decimalLabel} of experience building React, Angular, and GenAI/RAG applications.`
      );
    }
  }, [exp.decimalLabel]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0E0F12] text-[#F4F4F5] relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FF6B2C] focus:text-[#0E0F12] focus:font-semibold"
        >
          Skip to main content
        </a>
        <CursorGlow />
        <Navbar onOpenChat={() => setIsChatOpen(true)} />
        <main id="main-content">
          <Hero onOpenChat={() => setIsChatOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Awards />
        </main>
        <Contact onOpenChat={() => setIsChatOpen(true)} />
        <ChatWidget
          isOpen={isChatOpen}
          onOpen={() => setIsChatOpen(true)}
          onClose={() => setIsChatOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
