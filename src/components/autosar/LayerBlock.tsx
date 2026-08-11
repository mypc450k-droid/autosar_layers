import type { LampValue, SimulationState } from "@/lib/autosar/types";
import type { SignalPathNodeId } from "@/lib/autosar/types";
import { LayerIcon } from "./LayerIcon";

interface LayerBlockProps {
  id: SignalPathNodeId;
  layerLabel: string;
  name: string;
  subtitle?: string;
  isActive: boolean;
  isCurrent: boolean;
  isCompleted: boolean;
  simulationState: SimulationState;
  showSwcDetails?: boolean;
  lampRequest?: LampValue;
  lampCommand?: LampValue;
  cabinLampOn?: boolean;
  childrenLabels?: string[];
  onClick: (id: SignalPathNodeId) => void;
}

function getLayerStatus(
  isCurrent: boolean,
  isCompleted: boolean,
  simulationState: SimulationState
): { label: string; className: string } {
  if (isCurrent) {
    return { label: "● ACTIVE", className: "text-[var(--autosar-signal)]" };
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
  subtitle,
  isActive,
  isCurrent,
  isCompleted,
  simulationState,
  showSwcDetails = false,
  lampRequest = "OFF",
  lampCommand = "OFF",
  cabinLampOn = false,
  childrenLabels,
  onClick,
}: LayerBlockProps) {
  const status = getLayerStatus(isCurrent, isCompleted, simulationState);

  return (
    <div className="flex flex-col items-center w-full">
      <button
        type="button"
        onClick={() => onClick(id)}
        className={[
          "autosar-layer-block group relative w-full max-w-lg text-left",
          isCurrent ? "autosar-layer-current" : "",
          isCompleted && !isCurrent ? "autosar-layer-completed" : "",
          isActive && !isCurrent ? "autosar-layer-active" : "",
          !isActive && !isCompleted && !isCurrent ? "autosar-layer-idle" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-current={isCurrent ? "step" : undefined}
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
              {name}
            </span>
            {subtitle && (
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

        {showSwcDetails && (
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
          </div>
        )}

        {childrenLabels && childrenLabels.length > 0 && (
          <div className="mt-2 space-y-0.5 font-mono text-[11px] text-[var(--autosar-muted)]">
            {childrenLabels.map((label) => (
              <div key={label} className="pl-2">└── {label}</div>
            ))}
          </div>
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
