<div align="center">
  <img src="frontend/public/logo.svg" alt="FixGen AI Logo" width="64" height="64" />
  <h1>FixGen AI</h1>
  <p><strong>Generation-Aware Field Repair Intelligence for Multi-Generational Industrial Machinery</strong></p>
  <p>Built by <strong>Team Synthron</strong> · Track: Industry 4.0 &amp; Manufacturing (IND02)</p>

  <p>
    <a href="https://fixgen-ai.vercel.app"><img src="https://img.shields.io/badge/Live%20App-Vercel-000000?style=flat-square&logo=vercel" alt="Live App on Vercel" /></a>
    <a href="https://fixgen-backend.onrender.com/api/health"><img src="https://img.shields.io/badge/API-Render-46E3B7?style=flat-square&logo=render&logoColor=000" alt="Backend API on Render" /></a>
    <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61DAFB?style=flat-square&logo=react&logoColor=000" alt="React + Vite" />
    <img src="https://img.shields.io/badge/Vector%20DB-ChromaDB-FF6F00?style=flat-square" alt="ChromaDB" />
    <img src="https://img.shields.io/badge/VLM-Gemini%20Vision%20%2B%20RAG-4285F4?style=flat-square&logo=google&logoColor=white" alt="Gemini" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License" /></a>
  </p>
</div>

---

## Overview

Industrial workshops routinely operate mixed fleets spanning **30+ years of machinery generations**—from 1980s belt-drive manual drill presses to geared-head DRO machines and modern CNC / DVR units. Standard repair chatbots hallucinate procedures across generations (for example, telling a technician to adjust a belt tensioner on a direct-drive DVR head, or misstating fuse/wiring ratings).

**FixGen AI** solves this with a **2-Pane Notebook VLM + Lens** workspace powered by **Gemini multimodal Vision/OCR** and **Dual-Query RAG** over ChromaDB + SQLite:

- **Multi-Source Notebook & Lens:** Upload machine photos, motor rating plates, purchase bills/invoices, or custom PDF manuals together—or skip scanning and pick directly from the indexed OEM library (**Select Model** / **Other custom brand**).
- **Generation-Aware Retrieval + Conflict Alerts:** Runs two ChromaDB queries in parallel—one locked to the target `machine_type` + `generation` (prioritizing exact `brand`), and one across sibling generations to flag mismatched voltage, fuse, RPM, or drive warnings.
- **Expandable Page-Cited Excerpts:** Every cited answer links to `<details>` passage cards showing the exact manual filename, page number, and quoted excerpt.
- **3-Tier Trust Verification:**
  - `verified_oem_manual` — Grounded directly in an indexed OEM manual.
  - `user_uploaded_manual` — Grounded in PDF manuals attached to the technician's session.
  - `generic_architecture_fallback` — Safe architectural guidance when no exact OEM manual is indexed, paired with motor-plate verification warnings.
- **Local / Unlisted Manufacturer Intake:** Guided intake flow (`company_name`, `model_number`, `purchase_year`, motor plate, bill/manual) that stores reviewed workshop equipment in SQLite (`unlisted_machines`).
- **Pre-Indexed Knowledge Base Ready Out of the Box:** Ships with **16 OEM manuals (1,456 indexed chunks)** and reference photos across `pillar_drill`, `mill_drill`, and `drill_press`.

---

## Live Deployments

| Component | Host | URL |
| :--- | :--- | :--- |
| **Web App (React + Vite)** | Vercel | https://fixgen-ai.vercel.app |
| **REST API (FastAPI + ChromaDB)** | Render | https://fixgen-backend.onrender.com/api/health |

> **Note:** The Render Free instance spins down after 15 minutes of inactivity; the frontend automatically warms `/api/health` on load (first request after sleep may take ~30–45 seconds).

---

## Architecture

```mermaid
flowchart LR
    UI["2-Pane Notebook UI\n(Lens & Files / Select Model)"] -->|"WebP <=1024px + PDFs"| API["FastAPI Backend"]
    API -->|"Stage A: Multimodal ID & OCR"| Gemini["Gemini Vision + Synthesis\n(gemini-3.5-flash-lite)"]
    API -->|"Optional CLIP similarity"| CLIP["clip_refs (ChromaDB)"]
    API -->|"Stage B: Gating"| Gate{"Known OEM &\nConfidence >= 85%?"}
    Gate -->|"Unknown / Local"| Intake["Local Machine Intake\n(SQLite unlisted_machines)"]
    Gate -->|"Low Confidence"| Clarify["1-Tap Generation Clarify"]
    Gate -->|"Verified / Manual Ready"| RAG["Dual-Query RAG\n(Session + Target Gen + Other Gens)"]
    RAG -->|"Chunks + History"| Gemini
    Gemini -->|"Plain-text Answer, Citations,\nCross-Gen Warnings & Follow-ups"| UI
```

See [docs/architecture.md](docs/architecture.md) for full gating thresholds, prompt contracts, and optimization notes.

---

## Supported Machinery & Generation Taxonomy

| Machine Type | Gen 1 (Belt / Manual) | Gen 2 (Geared / DRO / Variable) | Gen 3 (Digital / Smart / CNC) |
| :--- | :--- | :--- | :--- |
| **Pillar Drill** (`pillar_drill`) | Hinged pulley hood, stepped V-belts, toggle/paddle switch | Geared headstock with speed-shift levers | OLED/LED panel, stepless rotary dial, digital depth readout |
| **Mill-Drill** (`mill_drill`) | Smooth round cylindrical column, belt drive | Square dovetail column, geared head or DRO | Enclosed benchtop CNC frame without manual handwheels |
| **Drill Press** (`drill_press`) | Stepped-pulley cover, basic safety key switch | Integrated LCD RPM/depth display, mechanical variable dial | Direct-drive DVR programmable electronic headstock |

Includes recognition rules for **50+ OEM brands** in [constants.py](backend/app/constants.py) (including Axminster, Baileigh, Batliboi, Bernardo, Clarke, Delta, Flott, Grizzly, Haas, HMT, JET, Jyoti CNC, Makita, NOVA, Optimum, Powermatic, Precision Matthews, Rikon, Rong Fu, Sealey, SIEG, Tormach, Warco, and more) plus any unlisted local manufacturer.

---

## Project Structure

```text
FixGen-AI/
├── backend/
│   ├── app/
│   │   ├── api/routes/          # health, diagnose (/identify-and-diagnose, /clarify), local, manuals
│   │   ├── db/                  # SQLite (WAL + indexed metadata) & ChromaDB collection caches
│   │   ├── models/              # Pydantic request/response schemas
│   │   ├── prompts/             # Strict-JSON Gemini prompts (vision, RAG + history, local fusion)
│   │   ├── services/            # Shared GenAI client, TTL cache, PDF chunking, RAG, vision, storage
│   │   ├── config.py            # Environment settings & upload size limits
│   │   ├── constants.py         # Known OEM list & generation taxonomy
│   │   └── main.py              # FastAPI app, GZip, CORS, timing headers & global error handler
│   ├── storage/
│   │   ├── chroma_db/           # Pre-indexed ChromaDB vectors (1,456 manual chunks + 80 CLIP refs)
│   │   ├── fixgen.db            # Pre-indexed SQLite metadata (16 OEM manuals + unlisted intake)
│   │   └── uploads/             # Runtime uploads for manuals, bills, and temp_sessions (gitignored)
│   ├── Dockerfile               # Lightweight single-worker image (512 MB RAM safe)
│   ├── requirements.txt         # Core production dependencies (no PyTorch overhead)
│   ├── requirements-clip.txt    # Optional CLIP dependencies (sentence-transformers + Pillow)
│   └── .env.example
├── frontend/
│   ├── public/logo.svg          # App icon & SVG brand mark
│   ├── src/
│   │   ├── api/client.js        # Fetch wrapper with AbortController timeouts, GET retries & caching
│   │   ├── components/
│   │   │   ├── chat/            # ChatPanel (multi-turn Notebook) & CitationList (<details>)
│   │   │   ├── common/          # Navbar, TrustBadge, ConflictAlert
│   │   │   ├── manuals/         # ManualUploadModal
│   │   │   └── scanner/         # ImageUploader (Lens & Files), ClarificationCard, LocalMachineForm
│   │   ├── pages/               # HomePage, DiagnosePage (2-pane Notebook), LibraryPage (lazy-loaded)
│   │   ├── utils/imageResize.js # Client-side WebP/JPEG compression (<=1024px)
│   │   └── index.css            # Responsive dark UI theme (desktop + mobile 360px–430px)
│   ├── Dockerfile               # Nginx static build container for Docker Compose
│   ├── package.json
│   ├── vite.config.js           # Chunked Vite build (react-vendor, icons)
│   └── .env.example
├── dataset/                     # Sample reference images & OEM PDF manuals (drill_press, mill_drill, pillar_drill)
├── scripts/                     # Dataset downloader, PDF ingestion & CLIP indexing utilities
├── docs/                        # Architecture specification
├── docker-compose.yml           # Local full-stack runner (backend + frontend)
├── render.yaml                  # Render Docker Blueprint for backend
├── vercel.json                  # Vercel SPA rewrite & build config
└── netlify.toml                 # Netlify build & header config
```

---

## Quick Start

### Option A — Local Development

#### 1. Configure Environment Variables

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Set your Google AI Studio key in `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

For local frontend development, set `frontend/.env` to:

```env
VITE_API_BASE_URL=http://localhost:8000
```

#### 2. Run Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux:        source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Swagger API docs: http://localhost:8000/docs

#### 3. Run Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

App URL: http://localhost:5173

---

### Option B — Docker Compose

```bash
GEMINI_API_KEY=your_gemini_api_key_here docker compose up --build
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8000 (`GET /api/health`)

---

## Environment Variables

| File | Variable | Default | Description |
| :--- | :--- | :--- | :--- |
| `backend/.env` | `GEMINI_API_KEY` | *(required)* | Google AI Studio API key for Gemini Vision & RAG |
| `backend/.env` | `GEMINI_MODEL` | `gemini-3.5-flash-lite` | Gemini model ID used for vision and synthesis |
| `backend/.env` | `CONFIDENCE_THRESHOLD` | `85` | Minimum confidence (%) before triggering 1-tap clarification |
| `backend/.env` | `CLIP_THRESHOLD` | `0.72` | Cosine similarity threshold when `ENABLE_CLIP=true` |
| `backend/.env` | `ENABLE_CLIP` | `false` | Enables optional CLIP visual embeddings (`requirements-clip.txt`) |
| `backend/.env` | `CORS_ORIGINS` | `http://localhost:5173,...` | Comma-separated allowed frontend origins |
| `frontend/.env` | `VITE_API_BASE_URL` | `http://localhost:8000` | Backend API base URL baked into Vite at build time |

---

## API Reference

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service status, active model, indexed chunk count, and CLIP availability |
| `POST` | `/api/identify-and-diagnose` | Upload photos, bills, or PDFs + question (`files`, `file_roles`, `session_id`, `active_sources`, `use_oem_library`) |
| `POST` | `/api/clarify` | Query/follow-up using confirmed machine metadata, OEM library, or session PDFs + conversation history |
| `POST` | `/api/submit-local-machine` | Submit unlisted manufacturer details, motor rating plate, purchase bill, and/or manual |
| `GET` | `/api/local/pending` | List pending unlisted manufacturer intake records |
| `GET` | `/api/manuals` | List all indexed OEM manuals from SQLite (`Cache-Control` + TTL cached) |
| `POST` | `/api/manuals/upload` | Upload and index a new OEM PDF manual (SHA-256 deduplicated, 8-chunk low-RAM batches) |

---

## Dataset & Manual Ingestion

The repository already ships with **16 pre-indexed OEM manuals (1,456 chunks)** in `backend/storage/fixgen.db` and `backend/storage/chroma_db/`. To add more OEM manuals or rebuild the index from scratch:

```bash
pip install -r scripts/requirements-scripts.txt

# 1. Optional: download reference images & OEM PDFs into dataset/
python scripts/build_dataset.py

# 2. Index dataset/manuals/<machine_type>/<gen>/*.pdf into ChromaDB + SQLite (SHA-256 deduplicated)
python scripts/ingest_manuals.py

# 3. Optional: compute CLIP embeddings (requires backend/requirements-clip.txt)
python scripts/index_clip_images.py
```

You can also upload additional OEM PDF manuals directly through the **Library** page in the web UI.

---

## Deployment Notes

- **Frontend (Vercel):** Configured via [vercel.json](vercel.json) and [frontend/vercel.json](frontend/vercel.json). Set `VITE_API_BASE_URL` in Vercel Environment Variables to your hosted backend URL and deploy.
- **Frontend (Netlify):** Configured via [netlify.toml](netlify.toml). Set `VITE_API_BASE_URL` in Netlify Environment Variables.
- **Backend (Render):** Use [render.yaml](render.yaml) (or a Docker Web Service with Root Directory `backend`), set `GEMINI_API_KEY` and `CORS_ORIGINS`, and keep `--workers 1` (already configured in [backend/Dockerfile](backend/Dockerfile)) because embedded SQLite WAL + ChromaDB `PersistentClient` are single-process.
- **Backend (Hugging Face Spaces — Docker):** Point to `backend/Dockerfile` (exposes port `7860` by default) and configure `GEMINI_API_KEY` and `CORS_ORIGINS` as Space variables/secrets.
