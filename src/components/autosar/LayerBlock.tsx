import type { LampValue } from "@/lib/autosar/types";
import type { SignalPathNodeId } from "@/lib/autosar/types";

interface LayerBlockProps {
  id: SignalPathNodeId;
  layerLabel: string;
  name: string;
  isActive: boolean;
  isCurrent: boolean;
  isCompleted: boolean;
  showSwcDetails?: boolean;
  lampRequest?: LampValue;
  lampCommand?: LampValue;
  cabinLampOn?: boolean;
  childrenLabels?: string[];
  onClick: (id: SignalPathNodeId) => void;
}

export function LayerBlock({
  id,
  layerLabel,
  name,
  isActive,
  isCurrent,
  isCompleted,
  showSwcDetails = false,
  lampRequest = "OFF",
  lampCommand = "OFF",
  cabinLampOn = false,
  childrenLabels,
  onClick,
}: LayerBlockProps) {
  return (
    <div className="flex flex-col items-center w-full">
      <button
        type="button"
        onClick={() => onClick(id)}
        className={[
          "autosar-layer-block group relative w-full max-w-md text-left transition-all duration-300",
          isCurrent ? "autosar-layer-current" : "",
          isActive || isCompleted ? "autosar-layer-active" : "",
          !isActive && !isCompleted && !isCurrent ? "autosar-layer-idle" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-current={isCurrent ? "step" : undefined}
      >
        <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          {layerLabel}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-base font-semibold text-[var(--autosar-text)]">
            {name}
          </span>
          {isCurrent && (
            <span
              className="autosar-signal-pulse h-2.5 w-2.5 rounded-full bg-[var(--autosar-signal)]"
              aria-hidden="true"
            />
          )}
          {isCompleted && !isCurrent && (
            <span className="font-mono text-[10px] text-[var(--autosar-success)]">
              ✓
            </span>
          )}
        </div>

        {showSwcDetails && (
          <div className="mt-3 space-y-1 border-t border-[var(--autosar-border)] pt-3 font-mono text-[11px] text-[var(--autosar-muted)]">
            <div>Runnable: <span className="text-[var(--autosar-text)]">SWC1_Main</span></div>
            <div>Input: <span className="text-[var(--autosar-accent)]">LampRequest = {lampRequest}</span></div>
            <div>Output: <span className="text-[var(--autosar-accent)]">LampCommand = {lampCommand}</span></div>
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
          <div className="mt-3 flex items-center gap-2">
            <div
              className={[
                "h-8 w-8 rounded-full border-2 transition-all duration-500",
                cabinLampOn
                  ? "border-amber-400 bg-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.8)]"
                  : "border-[var(--autosar-border)] bg-[var(--autosar-surface)]",
              ].join(" ")}
              aria-label={cabinLampOn ? "Cabin lamp on" : "Cabin lamp off"}
            />
            <span className="font-mono text-xs text-[var(--autosar-muted)]">
              {cabinLampOn ? "ON" : "OFF"}
            </span>
          </div>
        )}

        <span className="absolute inset-0 rounded-lg ring-0 ring-[var(--autosar-accent)]/0 transition-all group-hover:ring-2 group-hover:ring-[var(--autosar-accent)]/30" />
      </button>
    </div>
  );
}
