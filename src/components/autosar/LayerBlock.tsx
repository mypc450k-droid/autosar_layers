import type { LampValue, SimulationState } from "@/lib/autosar/types";
import type { AutosarModuleId, SignalPathNodeId } from "@/lib/autosar/types";
import { LayerIcon } from "./LayerIcon";
import { LayerModulesGrid } from "./LayerModulesGrid";

interface LayerBlockProps {
  id: SignalPathNodeId;
  layerLabel: string;
  name: string;
  displayName?: string;
  subtitle?: string;
  isActive: boolean;
  isCurrent: boolean;
  isCompleted: boolean;
  isSelected: boolean;
  isExpanded: boolean;
  showModules: boolean;
  simulationState: SimulationState;
  showSwcDetails?: boolean;
  lampRequest?: LampValue;
  lampCommand?: LampValue;
  cabinLampOn?: boolean;
  selectedModuleId?: AutosarModuleId | null;
  activeModuleIds?: AutosarModuleId[];
  onClick: (id: SignalPathNodeId) => void;
  onModuleClick: (moduleId: AutosarModuleId) => void;
  onOpenStudio?: () => void;
}

function getLayerStatus(
  isCurrent: boolean,
  isCompleted: boolean,
  isSelected: boolean,
  simulationState: SimulationState
): { label: string; className: string } {
  if (isCurrent) {
    return { label: "● ACTIVE", className: "text-[var(--autosar-signal)]" };
  }
  if (isSelected) {
    return { label: "● SELECTED", className: "text-[var(--autosar-violet)]" };
  }
  if (isCompleted || simulationState === "completed") {
    return { label: "✓ DONE", className: "text-[var(--autosar-success)]" };
  }
  return { label: "● READY", className: "text-[var(--autosar-muted)]" };
}

export function LayerBlock({
  id,
  layerLabel,
  name,
  displayName,
  subtitle,
  isActive,
  isCurrent,
  isCompleted,
  isSelected,
  isExpanded,
  showModules,
  simulationState,
  showSwcDetails = false,
  lampRequest = "OFF",
  lampCommand = "OFF",
  cabinLampOn = false,
  selectedModuleId = null,
  activeModuleIds = [],
  onClick,
  onModuleClick,
  onOpenStudio,
}: LayerBlockProps) {
  const status = getLayerStatus(
    isCurrent,
    isCompleted,
    isSelected,
    simulationState
  );
  const title = displayName ?? name;

  return (
    <div className="flex flex-col items-center w-full">
      <button
        type="button"
        onClick={() => onClick(id)}
        className={[
          "autosar-layer-block group relative w-full max-w-lg text-left",
          isCurrent ? "autosar-layer-current" : "",
          isSelected && !isCurrent ? "border-[var(--autosar-violet)] shadow-[0_0_20px_rgba(139,92,246,0.15)]" : "",
          isCompleted && !isCurrent && !isSelected ? "autosar-layer-completed" : "",
          isActive && !isCurrent && !isSelected ? "autosar-layer-active" : "",
          !isActive && !isCompleted && !isCurrent && !isSelected
            ? "autosar-layer-idle"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-current={isCurrent ? "step" : undefined}
        aria-expanded={isExpanded}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <LayerIcon nodeId={id} />
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--autosar-muted)] truncate">
              {layerLabel}
            </span>
          </div>
          <span className={`font-mono text-[10px] shrink-0 ${status.className}`}>
            {status.label}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <div>
            <span className="font-mono text-base font-semibold text-[var(--autosar-text)]">
              {title}
            </span>
            {subtitle && !showModules && (
              <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
                {subtitle}
              </p>
            )}
          </div>
          {isCurrent && (
            <span
              className="autosar-signal-pulse h-2.5 w-2.5 rounded-full bg-[var(--autosar-signal)] shadow-[0_0_10px_var(--autosar-glow)]"
              aria-hidden="true"
            />
          )}
        </div>

        {showSwcDetails && showModules && (
          <div className="mt-3 space-y-1 border-t border-[var(--autosar-border-dim)] pt-3 font-mono text-[11px]">
            <div>
              <span className="text-[var(--autosar-muted)]">Runnable </span>
              <span className="text-[var(--autosar-text)]">SWC1_Main</span>
            </div>
            <div>
              <span className="text-[var(--autosar-muted)]">Input </span>
              <span className="text-[var(--autosar-accent)]">
                LampRequest = {lampRequest}
              </span>
            </div>
            <div>
              <span className="text-[var(--autosar-muted)]">Output </span>
              <span className="text-[var(--autosar-signal)]">
                LampCommand = {lampCommand}
              </span>
            </div>
            {onOpenStudio && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenStudio();
                }}
                className="mt-2 w-full rounded border border-[var(--autosar-signal)]/50 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-signal)] hover:bg-[rgba(0,212,255,0.08)]"
              >
                Enter SWC1 Studio
              </button>
            )}
          </div>
        )}

        {showModules && isExpanded && (
          <LayerModulesGrid
            layerId={id}
            selectedModuleId={selectedModuleId}
            activeModuleIds={activeModuleIds}
            onModuleClick={onModuleClick}
          />
        )}

        {id === "cabin-lamp" && (
          <div className="mt-3 flex items-center gap-3">
            <div
              className={[
                "h-10 w-10 rounded-full border-2 transition-all duration-500",
                cabinLampOn
                  ? "border-[var(--autosar-warning)] bg-[var(--autosar-warning)]/30 shadow-[0_0_20px_rgba(245,158,11,0.6)]"
                  : "border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)]",
              ].join(" ")}
              aria-label={cabinLampOn ? "Cabin lamp on" : "Cabin lamp off"}
            />
            <span className="font-mono text-xs text-[var(--autosar-muted)]">
              CABIN LAMP {cabinLampOn ? "ON" : "OFF"}
            </span>
          </div>
        )}

        <span className="absolute inset-0 rounded-lg ring-0 ring-[var(--autosar-accent)]/0 transition-all group-hover:ring-2 group-hover:ring-[var(--autosar-accent)]/20 group-focus-visible:ring-2 group-focus-visible:ring-[var(--autosar-signal)]" />
      </button>
    </div>
  );
}
