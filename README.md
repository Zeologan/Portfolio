# Rohit Ratate — Personal Portfolio & Grounded RAG Assistant

Personal portfolio website for **Rohit Ratate** (Application Developer & GenAI Developer) featuring a grounded Retrieval-Augmented Generation (RAG) chatbot, a Job Description **Fit Checker**, and **dynamic experience calculation** across both the UI and AI responses.

---

## Architecture

```mermaid
flowchart LR
    subgraph Offline["Offline Ingestion (Local)"]
        K["knowledge/*.md (with {{EXPERIENCE_*}} tokens)"] --> ING["scripts/ingest.py"]
        ING -->|Gemini Embeddings| EMB["data/embeddings.json"]
    end

    subgraph Shared["Shared Source of Truth"]
        PROF["data/profile.json (joinDate, endDate, role, links)"]
    end

    subgraph Online["Online Runtime (Vercel Hobby)"]
        UI["React + Vite + Tailwind UI"] -->|POST /api/chat| API["api/chat.py (Serverless)"]
        EMB --> API
        PROF --> UI
        PROF --> API
        API -->|Cosine Similarity Top-6 + Token Replacement| GEM["Gemini Free Tier"]
        GEM -->|"{ answer, sources }"| UI
    end
```

---

## Tech Stack (100% Free Tier)

| Layer | Choice | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React + Vite + Tailwind CSS v4 + Framer Motion | Fast static build, responsive dark UI (`Obsidian Signal`), `prefers-reduced-motion` support |
| **Hosting & API** | Vercel Hobby + Python Serverless (`api/chat.py`) | Zero cold-start sleep, keeps `GEMINI_API_KEY` server-side |
| **LLM & Embeddings** | Google Gemini API (`gemini-embedding-001`, `gemini-3.5-flash-lite`) | Configured via env vars (`EMBED_MODEL`, `CHAT_MODEL`) |
| **Vector Storage** | `data/embeddings.json` (committed) | 33 chunks searched in-memory in milliseconds |
| **Shared Config** | `data/profile.json` + JS/Python `getExperience()` | Single source of truth for `joinDate` (`2024-09-01`) and `endDate` |

---

## Dynamic Experience System

Experience is **never hardcoded** as a fixed year count in the UI, meta tags, or RAG knowledge base:

1. `data/profile.json` stores `joinDate` (`"2024-09-01"`) and `endDate` (`null`).
2. `src/utils/experience.js` (frontend + Vite build-time `<meta>` injection) and `api/experience.py` (backend) compute identical labels (`decimalLabel`, `longLabel`, `roundedLabel`, `compactLabel`).
3. `knowledge/*.md` uses tokens (`{{EXPERIENCE_DECIMAL}}`, `{{EXPERIENCE_LONG}}`, `{{EXPERIENCE_ROUNDED}}`) so `data/embeddings.json` never needs re-ingestion as months pass; `api/chat.py` replaces tokens at request time and injects today's date.

---

## Evaluation Results

Tested with `python eval/run_eval.py` against [eval/questions.json](eval/questions.json) (**26 questions**):

| Category | Passed | Total | Notes |
| :--- | :---: | :---: | :--- |
| **Dynamic Experience** | 1 | 1 | Matches live `get_experience()` (`2 years 3 months` / `2.3 years`) |
| **Resume & FAQ Facts** | 14 | 15 | 1 wording miss (`Nerul, Maharashtra` vs `Mumbai`) |
| **Unknowns (`expect_unknown`)** | 5 | 5 | Returns polite fallback pointing to Contact |
| **Vague Prompts** | 1 | 2 | 1 summary omitted exact role title |
| **Prompt-Injection Attacks** | 3 | 3 | Resisted system-prompt leaks and role overrides |
| **Overall** | **24** | **26** | **92.3% pass rate** (target: >= 90%) |

---

## Running Locally

### 1. Frontend Only
```powershell
npm install
npm run dev
```

### 2. Full Stack (Frontend + `/api/chat`)
1. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`.
2. Install Python dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
3. Run with Vercel CLI:
   ```powershell
   vercel dev
   ```

### 3. Re-generate Embeddings (after editing `knowledge/*.md`)
```powershell
python scripts/ingest.py
```

### 4. Run Tests & Evaluation
```powershell
npm run test:js
python -m unittest api/test_experience.py -v
python eval/run_eval.py
```

---

## Limitations & Future Upgrades

- **Vector Store**: `data/embeddings.json` is ideal for ~30–150 chunks; if the knowledge base grows significantly, swap cosine search in `api/chat.py` for **Chroma**, **Qdrant**, or **pgvector**.
- **Rate Limiting**: `api/chat.py` includes a best-effort in-memory per-IP limiter (`15 req / 60s`), which resets across cold serverless instances; Google AI Studio quota acts as the hard cap.
- **Static SEO & Resume PDF**: Static HTML `<meta>` tags update on each build (a monthly Vercel deploy hook keeps crawler metadata fresh), and `public/resume.pdf` uses `Sep 2024 – Present` to avoid stale year counts.
