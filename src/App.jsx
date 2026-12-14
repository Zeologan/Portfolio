import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import CursorGlow from "./components/CursorGlow.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import { profile } from "./config/profile.js";
import { getExperience } from "./utils/experience.js";

export default function App() {
  const exp = getExperience();

  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        `${profile.name} — ${profile.roleTitle} with ${exp.decimalLabel} of experience building React, Angular, and GenAI/RAG applications.`
      );
    }
  }, [exp.decimalLabel]);

  const handleOpenChat = () => {
    alert("AI Chat Widget & Fit Checker will be wired in Stage D.");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0E0F12] text-[#F4F4F5] relative">
        <CursorGlow />
        <Navbar onOpenChat={handleOpenChat} />
        <main>
          <Hero onOpenChat={handleOpenChat} />
          <About />
          <Skills />
          <Projects />
          <Experience />
        </main>
        <Contact onOpenChat={handleOpenChat} />
      </div>
    </MotionConfig>
  );
}
