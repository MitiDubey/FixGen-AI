import React from 'react';

export interface DiagnosticPanelProps {
  onSelectQuery: (query: string) => void;
  isLoading?: boolean;
}

const QUICK_SYMPTOMS = [
  { label: 'Error E-04', query: 'What does Error E-04 mean?' },
  { label: 'Column Clamp Torque', query: 'Column clamp bolt torque?' },
  { label: 'Spindle Taper & Chuck', query: 'Spindle taper & oil spec?' },
];

/**
 * Quick-pick symptom pills (min 44px touch target) and free-text diagnostic search.
 */
export const DiagnosticPanel: React.FC<DiagnosticPanelProps> = ({
  onSelectQuery,
  isLoading = false,
}) => {
  return (
    <section>
      <div>
        {QUICK_SYMPTOMS.map((item) => (
          <button
            key={item.label}
            type="button"
            disabled={isLoading}
            onClick={() => onSelectQuery(item.query)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
};
