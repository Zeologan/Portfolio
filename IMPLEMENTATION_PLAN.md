# Portfolio Website with RAG Chatbot — Implementation Plan ("Obsidian Signal")

## 1. Design Concept — "Obsidian Signal"

**Obsidian Signal** blends editorial dark-mode minimalism with crisp, SaaS-grade motion so recruiters understand who Rohit Ratate is, what he ships, and how to test his AI skills within 30 seconds. A deep charcoal canvas (`#0E0F12`) paired with warm electric amber (`#FF6B2C`) gives technical authority without feeling sterile, while floating glass controls and tactile `+`-marked bento cards create subtle depth. Every heavy visual effect degrades cleanly on mobile and respects `prefers-reduced-motion`.

---

## 2. Borrowed Ideas from Reference UIs

| Reference | Component / Pattern | How It Will Be Adapted |
| :--- | :--- | :--- |
| **Dark Theme Portfolio** *(Amelia Carter)* | Oversized Hero Display Name | Edge-to-edge `ROHIT RATATE` display typography anchoring the hero, paired with your framed studio portrait (`Passport size photo.png`)—without any orange wash over your face. |
| **Dark Theme Portfolio** *(Amelia Carter)* | `+` Corner-Marked Stat Tiles | Two dark bento stat tiles in the About section showing live `getExperience()` (`2.3 yrs` / `2 years 3 months`) and `50+` UI screens shipped. |
| **Dark Theme Portfolio** *(Amelia Carter)* | Watermarked Section Header & 2×2 Grid | Subtle ghosted `WORK` / `PROJECTS` background title behind interactive project & case-study cards with hover detail overlays. |
| **Cool Theme Portfolio** *(Dentora + Video)* | Floating Glass Pill Navbar | Centered, translucent `backdrop-blur` pill navigation bar (`About`, `Skills`, `Work`, `Contact`) + `Ask AI` quick-trigger button. |
| **Cool Theme Portfolio** *(Dentora + Video)* | Blur-to-Sharp Scroll Reveals | Smooth `opacity` + subtle `blur(6px) → blur(0)` entrance on scroll (disabled automatically when `prefers-reduced-motion: reduce` is set). |
| **Cool Theme Portfolio** *(Dentora)* | Two-Tone Editorial Statement | High-contrast white + muted-slate split headline in About to highlight *"fast web apps"* and *"practical AI tools"*. |
| **Brown Theme Portfolio** *(Sanvera)* | Numbered Interactive Capability List | `01`–`04` skill categories (`GenAI & RAG`, `Frontend`, `Backend & APIs`, `Tools`) where hovering/clicking highlights the stack and updates a live detail panel. |
| **Brown Theme Portfolio** *(Sanvera)* | 3-Step Architecture Flow & FAQ | Clean horizontal flow diagram inside the **ATS Resume Checker** case study (`Upload → Score ≥ 80? → Eligible / LLM Fixes`) and a compact recruiter FAQ / Fit Checker entry. |

---

## 3. Visual System (Colors, Fonts, Spacing, Motion)

- **Color Palette**:
  - Background Primary: `#0E0F12` (Obsidian Charcoal)
  - Surface / Cards: `#16181D` with `1px solid rgba(255, 255, 255, 0.08)`
  - Elevated Glass: `rgba(22, 24, 29, 0.72)` + `backdrop-filter: blur(12px)`
  - Text Primary: `#F4F4F5` | Text Muted: `#9CA3AF`
  - Primary Accent: `#FF6B2C` (Electric Amber — CTAs, active indicators, `+` markers)
  - Secondary Status Accent: `#10B981` (Emerald — `"Open to opportunities"` / `"Shipped"` badge) & `#F59E0B` (`"In progress / prototype"` badge)
- **Typography**:
  - *Display*: `Space Grotesk` (bold, tight tracking for hero name & section headings)
  - *Body*: `Inter` (clean readability at 16px+ on mobile & desktop)
  - *Mono / Code / Badges*: `JetBrains Mono` (tech tags, `01`–`04` indices, source file citations)
- **Spacing**: `max-w-6xl` (`1152px`) container, `px-5 md:px-8`, generous vertical rhythm (`py-20 md:py-28`) so sections breathe.
- **Motion Principles**:
  - Wrapped in Framer Motion `<MotionConfig reducedMotion="user">`.
  - GPU-only transforms (`transform`, `opacity`, light `filter: blur`)—no layout-thrashing animations.
  - Custom subtle cursor glow/ring on pointer devices (`@media (pointer: fine)` only; hidden on touch/mobile).

---

## 4. Page Structure & Key Interactions

1. **Floating Pill Navbar**: Sticky glass pill with section links, Resume download link, and an `Ask AI` pill button that opens the chat widget.
2. **Hero Section**:
   - Headline: **"I build fast web apps and practical AI tools."**
   - Subheadline with live `getExperience()` label (e.g., *"Application Developer with 2.3 years of experience in Angular, React & GenAI."*), `Resume PDF` & `Contact` CTAs, and framed `Passport size photo.png` + floating live-status chip (`Available for Frontend & GenAI roles`).
   - *Interaction*: Subtle mouse-reactive tilt/glow on the portrait card (desktop only) + click-to-open AI chat.
3. **About & Live Stats Bento**:
   - Cropped `Ignative 2025 candid photo.JPG`, two-tone growth story (upskilling across React, Angular, and GenAI as product needs evolve), Education (`B.Sc. CS, Mumbai University — 9.14 CGPI`), and two `+`-marked stat cards (`{{EXPERIENCE}}` live counter + `50+` UI screens).
   - *Interaction*: Animated count-up on first scroll into view.
4. **Skills (`01`–`04` Interactive Index)**:
   - Numbered rows (`01 Generative AI & RAG`, `02 Frontend`, `03 Backend & APIs`, `04 Tools`).
   - *Interaction*: Selecting or hovering a row expands/highlights the exact tools you can defend in an interview.
5. **Work & Projects (Interactive Grid + Case Study Drawer/Modal)**:
   - **Card 1 (Work — Shipped)**: *AI-Powered ATS Resume Score Checker* (`7,000+ active students`, `React, LLM, Python Django, MySQL, Redis`) — opens an interactive case study modal with Problem, Role, visual Flow Diagram (`Upload → ATS Score → ≥80 Eligible / <80 LLM Suggestions`), Tech Stack, and Impact.
   - **Card 2 (Work — In Progress / Prototype)**: *Internal Policy Chatbot for Employees* (`RAG, LLM, Vector DB, React, FastAPI`) — clearly badged `In Progress / Prototype` (high-level only, no internal data).
   - **Card 3 (Personal Project — In Progress)**: *Document Intelligence – Chat with Your PDFs (RAG)* (`Python, FastAPI, LangChain, ChromaDB, Groq/OpenAI, PostgreSQL, JWT, React`) — multi-PDF RAG with JWT auth, per-user isolation, and `What I'd improve next`.
   - *Interaction*: Hover reveals stack/role preview; clicking opens the detailed Case Study drawer.
6. **Experience Timeline**:
   - `Application Developer — ITVedant Education Pvt. Ltd.` | `Sept 2024 – Present` with live computed duration (`2 years 3 months`).
7. **Contact & Footer**:
   - Email (`rohitratate855@gmail.com` with one-click copy), LinkedIn (`linkedin.com/in/rohitratate`), GitHub (`github.com/Zeologan`), Resume PDF download, and oversized ghosted footer wordmark.
8. **Floating AI Chat Widget (`Ask Rohit AI` + `Fit Checker`)**:
   - Bottom-right floating trigger → expandable drawer/modal (full-screen friendly on mobile).
   - **Tab 1 — Q&A**: Starter chips (*"What projects has he built?"*, *"How many years of experience does he have?"*, *"What is he learning now?"*), 500-char limit, loading state, source file badges under every answer, and polite fallback pointing to Contact when unsure.
   - **Tab 2 — Fit Checker**: Paste a Job Description (up to 3,000 chars) → retrieves top chunks and returns **Strong Matches**, **Partial Matches**, **Honest Gaps**, and a **1-paragraph summary**.

---

## 5. Final Tech Stack & Changes from `implementation-plan.md`

| Layer | Choice | Change from Plan? | Reason |
| :--- | :--- | :--- | :--- |
| **Frontend** | React + Vite + Tailwind CSS v4 | Same | Fast build, zero runtime CSS overhead, free. |
| **Motion & Icons** | `framer-motion` + `lucide-react` | **Added** | Needed for smooth blur-scroll reveals, case-study modal, and crisp tree-shaken icons while respecting `prefers-reduced-motion`. |
| **Shared Profile Config** | `data/profile.json` + `src/utils/experience.js` + `api/experience.py` | **Added** | Satisfies the Dynamic Experience requirement: one `joinDate` (`2024-09-01`) and `endDate` (`null`) read by both React and Python. |
| **SEO / Meta** | Vite `transformIndexHtml` + client update | **Enhanced** | Computes experience in `<meta name="description">` at build time and updates on the client. *(Note: A monthly GitHub Action → Vercel deploy hook can keep static crawler meta tags fresh without manual deploys.)* |
| **Resume PDF** | Static PDF in `public/` with `Sep 2024 – Present` + `"Last updated"` label | **Clarified** | A static PDF cannot auto-recalculate years; keeping `Sep 2024 – Present` avoids stale numbers. *(Future upgrade: a client-side print-to-PDF route.)* |
| **Backend API** | Vercel Python serverless (`api/chat.py`) | **Extended** | Single endpoint handles `mode: "chat"` and `mode: "fit"`, replaces `{{EXPERIENCE_*}}` tokens at request time, injects today's date, and enforces per-IP rate limiting. |
| **LLM & Embeddings** | Google Gemini API (free tier) via `google-genai` | Same | Model names read from `EMBED_MODEL` and `CHAT_MODEL` env vars so they can be swapped anytime. |
| **Testing** | `node --test` (JS) + `unittest` (Python) + `eval/run_eval.py` | **Added** | Verifies `getExperience()` edge cases and runs the 25+ question RAG evaluation (checking dynamic experience against today's date). |

---

## 6. Folder Structure

```text
portfolio/
├── public/
│   ├── resume.pdf                  # Copy of resume (no phone number)
│   └── images/                     # Optimized WebP/PNG photos
├── data/
│   ├── profile.json                # Single source of truth (joinDate, endDate, role, employer, links)
│   └── embeddings.json             # Generated offline by scripts/ingest.py
├── knowledge/
│   ├── about.md                    # Uses {{EXPERIENCE_DECIMAL}}, {{EXPERIENCE_LONG}}, etc.
│   ├── experience.md
│   ├── skills.md
│   ├── faq.md
│   └── projects/
│       ├── ats-resume-checker.md
│       ├── policy-chatbot-prototype.md
│       └── document-intelligence-rag.md
├── scripts/
│   └── ingest.py                   # Offline chunking + Gemini embeddings -> data/embeddings.json
├── eval/
│   ├── questions.json              # 25+ test questions (facts, unknowns, vague, prompt injection, dynamic exp)
│   └── run_eval.py                 # Automated evaluator checking must_include, unknown fallback, and live experience
├── api/
│   ├── chat.py                     # Vercel Python serverless function (chat + fit modes, token replacement, rate limit)
│   └── experience.py               # Python get_experience() reading data/profile.json
├── src/
│   ├── config/profile.js           # JS wrapper importing data/profile.json
│   ├── utils/experience.js         # JS getExperience(now) helper
│   ├── utils/experience.test.js    # Unit tests for edge cases
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── CaseStudyModal.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── ChatWidget.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── vercel.json                     # Bundles data/** into api/chat.py
├── requirements.txt
├── .env.example
└── README.md
```

---

## 7. Chatbot Architecture & Dynamic Experience Flow

1. **Offline Ingestion**: `scripts/ingest.py` reads `knowledge/*.md` (which use `{{EXPERIENCE_DECIMAL}}`, `{{EXPERIENCE_LONG}}`, `{{EXPERIENCE_ROUNDED}}` tokens), splits by headings (max 450 words, 50-word overlap), embeds via Gemini `EMBED_MODEL`, and writes `data/embeddings.json`. Because tokens are embedded, re-ingestion is never needed as months pass.
2. **Online Request (`POST /api/chat`)**:
   - Validates `mode` (`chat` <= 500 chars, `fit` <= 3,000 chars) and applies best-effort per-IP rate limiting.
   - Embeds the query, ranks `data/embeddings.json` by cosine similarity (`TOP_K = 4`).
   - Computes today's experience from `data/profile.json` via `api/experience.py`, replaces `{{EXPERIENCE_*}}` tokens in the retrieved chunks, and prepends `"Today's date is YYYY-MM-DD"` to the system prompt.
   - Returns `{ answer, sources }` (or friendly `429`/`503` error copy if Gemini free quota is hit).

---

## 8. Risks & Mitigations

| Risk | Mitigation |
| :--- | :--- |
| **Mobile Performance / Heavy Effects** | Keep custom cursor & portrait tilt desktop-only (`pointer: fine`), lazy-load `CaseStudyModal` and `ChatWidget`, convert photos to compressed WebP, target Lighthouse 90+ Perf / 95+ A11y. |
| **Gemini Free-Tier Quota Exhaustion** | Per-IP rate limit in `api/chat.py`, strict input caps, model names in env vars (`EMBED_MODEL`, `CHAT_MODEL`) for instant fallback, and friendly error UI pointing to Contact. |
| **Hallucination / Prompt Injection** | Strict system instruction (`Answer ONLY from CONTEXT`), fallback phrase required for unknowns, input sanitization, and 25+ eval tests including attack prompts. |
| **Accessibility** | Semantic landmarks, keyboard-navigable modals/tabs (`Escape` closes), `aria-live` for chat messages, WCAG AA contrast on `#0E0F12`, and `prefers-reduced-motion` support. |

---

## 9. Milestones (Build Stages)

- **Stage A**: Project setup (Vite + Tailwind + `data/profile.json` + `getExperience()` JS/Python + unit tests), design tokens, layout shell, ready to deploy to Vercel.
- **Stage B**: All portfolio sections (`Hero`, `About`, `Skills`, `Projects` + `CaseStudyModal`, `Experience`, `Contact`) populated with real resume content and clearly marked placeholders.
- **Stage C**: `knowledge/*.md` files (with tokens), `scripts/ingest.py`, `data/embeddings.json`, and `api/chat.py` (`chat` + `fit` modes + rate limit).
- **Stage D**: `ChatWidget.jsx` (Q&A + Fit Checker tabs) and `eval/questions.json` + `eval/run_eval.py` (25+ questions, targeting >= 90% pass).
- **Stage E**: Performance, accessibility, SEO meta injection, and `README.md` with architecture diagram.
