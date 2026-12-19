"""Pydantic models for FixGen-AI API requests and responses."""

from typing import List, Optional
from pydantic import BaseModel, Field


class IdentifyRequest(BaseModel):
    serial_prefix: Optional[str] = Field(
        default=None, description="Serial prefix e.g. PD1-XXXX, PD2-XXXX, PD3-XXXX"
    )


class IdentifyResponse(BaseModel):
    model: str
    generation: str
    serial_prefix: Optional[str] = None
    confidence: float = 1.0


class TroubleshootRequest(BaseModel):
    model: str
    generation: str
    question: str


class Citation(BaseModel):
    document_id: str
    page: int
    section: str
    verbatim_quote: str


class RepairStep(BaseModel):
    step_number: int
    instruction: str
    citation: Citation


class GenerationWarning(BaseModel):
    conflicting_generation: str
    parameter: str
    locked_spec: str
    conflicting_spec: str
    risk_note: str
    citation: Citation


class KeySpec(BaseModel):
    label: str
    value: str


class TroubleshootingResponse(BaseModel):
    answer_found: bool
    summary: str
    safety_checks: List[str] = Field(default_factory=list)
    steps: List[RepairStep] = Field(default_factory=list)
    has_generation_conflict: bool = False
    generation_warnings: List[GenerationWarning] = Field(default_factory=list)
    key_specs: List[KeySpec] = Field(default_factory=list)
