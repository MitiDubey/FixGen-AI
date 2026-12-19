import React from 'react';

export interface CitationItem {
  document_id: string;
  page: number;
  section: string;
  verbatim_quote: string;
}

export interface RepairStepItem {
  step_number: number;
  instruction: string;
  citation: CitationItem;
}

export interface RepairCardProps {
  summary: string;
  safetyChecks: string[];
  steps: RepairStepItem[];
  onSelectCitation: (citation: CitationItem) => void;
}

/**
 * Step-by-step repair instructions with LOTO safety checks and clickable citation chips.
 */
export const RepairCard: React.FC<RepairCardProps> = ({
  summary,
  safetyChecks,
  steps,
  onSelectCitation,
}) => {
  return (
    <article>
      <p>{summary}</p>
      {safetyChecks.length > 0 && (
        <div>
          <strong>SAFETY CHECK</strong>
          <ul>
            {safetyChecks.map((check, idx) => (
              <li key={idx}>{check}</li>
            ))}
          </ul>
        </div>
      )}
      <ol>
        {steps.map((step) => (
          <li key={step.step_number}>
            <span>{step.instruction}</span>{' '}
            <button type="button" onClick={() => onSelectCitation(step.citation)}>
              [{step.citation.document_id} | p. {step.citation.page}]
            </button>
          </li>
        ))}
      </ol>
    </article>
  );
};
