"""FastAPI server for FixGen-AI (/api/identify, /api/troubleshoot)."""

from typing import Optional
from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from schemas import IdentifyResponse, TroubleshootRequest, TroubleshootingResponse

app = FastAPI(title="FixGen-AI API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/api/identify", response_model=IdentifyResponse)
async def identify_equipment(
    serial_prefix: Optional[str] = Form(default=None),
    image: Optional[UploadFile] = File(default=None),
) -> IdentifyResponse:
    """Identify and lock the active pillar drill via nameplate photo or serial prefix (PD1/PD2/PD3)."""
    raise NotImplementedError("/api/identify endpoint not yet implemented.")


@app.post("/api/troubleshoot", response_model=TroubleshootingResponse)
async def troubleshoot(request: TroubleshootRequest) -> TroubleshootingResponse:
    """Execute generation-locked RAG + cross-generation conflict detection via Gemini 2.5 Flash."""
    raise NotImplementedError("/api/troubleshoot endpoint not yet implemented.")
