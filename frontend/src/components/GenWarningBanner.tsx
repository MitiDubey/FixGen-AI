import React from 'react';

export interface GenerationWarningItem {
  conflicting_generation: string;
  parameter: string;
  locked_spec: string;
  conflicting_spec: string;
  risk_note: string;
}

export interface GenWarningBannerProps {
  warnings: GenerationWarningItem[];
}

/**
 * Red/amber cross-generation mismatch alert banner with side-by-side spec comparison.
 */
export const GenWarningBanner: React.FC<GenWarningBannerProps> = ({ warnings }) => {
  if (!warnings.length) {
    return null;
  }

  return (
    <aside role="alert">
      <strong>CRITICAL: CROSS-GENERATION CONFLICT</strong>
      <ul>
        {warnings.map((warning, idx) => (
          <li key={idx}>
            {warning.parameter}: {warning.locked_spec} vs. {warning.conflicting_generation} ({warning.conflicting_spec}) — {warning.risk_note}
          </li>
        ))}
      </ul>
    </aside>
  );
};
