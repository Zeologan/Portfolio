import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { profile } from "./src/config/profile.js";
import { getExperience } from "./src/utils/experience.js";

function dynamicMetaPlugin() {
  return {
    name: "dynamic-experience-meta",
    transformIndexHtml(html) {
      const exp = getExperience(new Date());
      const description = `${profile.name} — ${profile.roleTitle} with ${exp.decimalLabel} of experience building React, Angular, and GenAI/RAG applications.`;
      return html.replace(/__META_DESCRIPTION__/g, description);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), dynamicMetaPlugin()],
});
