import React from 'react';
import type { CitationItem } from './RepairCard';

export interface CitationDrawerProps {
  citation: CitationItem | null;
  onClose: () => void;
}

/**
 * Slide-over drawer displaying the exact verbatim manual quote for a selected citation chip.
 */
export const CitationDrawer: React.FC<CitationDrawerProps> = ({ citation, onClose }) => {
  if (!citation) {
    return null;
  }

  return (
    <aside aria-label="Citation Drawer">
      <div>
        <strong>
          {citation.document_id} — Page {citation.page} ({citation.section})
        </strong>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
      <blockquote>{citation.verbatim_quote}</blockquote>
    </aside>
  );
};
