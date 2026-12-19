import React from 'react';

export interface EquipmentLockBarProps {
  model: string;
  generation: string;
  onSwitchEquipment?: () => void;
}

/**
 * Pinned top bar displaying the active locked equipment badge (e.g., LOCKED: PD-200 | Gen 2)
 * with an explicit equipment switcher / nameplate upload trigger.
 */
export const EquipmentLockBar: React.FC<EquipmentLockBarProps> = ({
  model,
  generation,
  onSwitchEquipment,
}) => {
  return (
    <header>
      <div>
        <span>LOCKED: {model} | {generation}</span>
      </div>
      {onSwitchEquipment && (
        <button type="button" onClick={onSwitchEquipment}>
          Switch Equipment
        </button>
      )}
    </header>
  );
};
