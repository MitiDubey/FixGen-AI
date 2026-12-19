# FixGen-AI

**Lock the generation. Cite the manual. Prevent the breakdown.**

Contextualized field repair intelligence for multi-generational industrial pillar drill machinery (**PD-100 Gen 1**, **PD-200 Gen 2**, **PD-300 Gen 3**).

## Overview

FixGen-AI prevents specification mix-ups across equipment generations by:
- **Dual-Mode Equipment Identification (`/api/identify`)**: Locks the active machine via nameplate photo (Gemini Vision) or serial prefix (`PD1-XXXX`, `PD2-XXXX`, `PD3-XXXX`).
- **Generation-Locked RAG (`/api/troubleshoot`)**: Filters ChromaDB retrieval strictly to the locked generation's manual chunks (`target_manual_chunks`).
- **Cross-Generation Conflict Detection**: Runs a secondary query across non-locked generations (`other_gen_chunks`) and flags torque, bolt grade, lubrication, spindle taper/chuck, and error code conflicts (`has_generation_conflict`).
- **Grounded Verbatim Citations**: Every repair step and conflict warning includes a `Citation` (`document_id`, `page`, `section`, `verbatim_quote`).

## Project Structure

```text
FixGenAI/
├── backend/
│   ├── manuals/          # PillarDrill_PD100_Gen1.pdf, PD200_Gen2.pdf, PD300_Gen3.pdf
│   ├── chroma_db/        # Local persistent ChromaDB vector store
│   ├── ingest.py         # PyMuPDF page chunker + metadata ingestion
│   ├── main.py           # FastAPI server (/api/identify, /api/troubleshoot)
│   ├── schemas.py        # Pydantic request/response models
│   ├── prompts.py        # Generation-locking SYSTEM_PROMPT
│   └── requirements.txt
├── frontend/
│   └── src/components/
│       ├── EquipmentLockBar.tsx
│       ├── DiagnosticPanel.tsx
│       ├── GenWarningBanner.tsx
│       ├── RepairCard.tsx
│       └── CitationDrawer.tsx
├── docs/                 # SRS, Implementation Plan, and Brand Style Guide
├── .env.example
└── README.md
```

## Setup

### 1. Environment Variables
Copy `.env.example` to `.env` and fill in your API key:

```bash
cp .env.example .env
```

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
python ingest.py
uvicorn main:app --reload
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
