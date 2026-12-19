"""PyMuPDF page chunker and ChromaDB ingestion pipeline for Pillar Drill manuals."""

from pathlib import Path

MANUALS_DIR = Path(__file__).parent / "manuals"
CHROMA_DB_DIR = Path(__file__).parent / "chroma_db"


def ingest_manuals() -> None:
    """Parse PDF manuals page-by-page and store embeddings in ChromaDB with metadata:
    document_id, model (PD-100/PD-200/PD-300), generation (Gen 1/Gen 2/Gen 3), page, section.
    """
    raise NotImplementedError("Manual ingestion pipeline not yet implemented.")


if __name__ == "__main__":
    ingest_manuals()
