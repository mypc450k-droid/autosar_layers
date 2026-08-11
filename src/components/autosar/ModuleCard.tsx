import type { AutosarModule } from "@/lib/autosar/types";
import { CABIN_LAMP_JOURNEY, isModuleInJourney } from "@/lib/autosar/modules";

interface ModuleCardProps {
  module: AutosarModule;
  isSelected: boolean;
  isActiveInSimulation: boolean;
  onClick: () => void;
}

export function ModuleCard({
  module,
  isSelected,
  isActiveInSimulation,
  onClick,
}: ModuleCardProps) {
  const inJourney = isModuleInJourney(module.id, CABIN_LAMP_JOURNEY);

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded border px-2 py-1.5 text-left font-mono text-[10px] transition-all",
        isSelected
          ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.12)] text-[var(--autosar-signal)] shadow-[0_0_12px_rgba(0,212,255,0.15)]"
          : isActiveInSimulation
            ? "border-[var(--autosar-success)] bg-[rgba(0,255,136,0.08)] text-[var(--autosar-success)]"
            : inJourney
              ? "border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)] text-[var(--autosar-text)] hover:border-[var(--autosar-accent)]"
              : "border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)]/50 text-[var(--autosar-muted)] hover:border-[var(--autosar-border)] hover:text-[var(--autosar-text)]",
      ].join(" ")}
      aria-pressed={isSelected}
    >
      <span className="block font-semibold">{module.name}</span>
      {isActiveInSimulation && (
        <span className="text-[9px] text-[var(--autosar-success)]">● LIVE</span>
      )}
    </button>
  );
}
