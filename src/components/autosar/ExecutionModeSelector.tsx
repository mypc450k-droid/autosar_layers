import type { ExecutionMode } from "@/lib/autosar/types";

interface ExecutionModeSelectorProps {
  mode: ExecutionMode;
  onChange: (mode: ExecutionMode) => void;
  disabled?: boolean;
}

export function ExecutionModeSelector({
  mode,
  onChange,
  disabled = false,
}: ExecutionModeSelectorProps) {
  return (
    <div className="autosar-panel rounded-lg p-3">
      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
        Execution Mode
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange("auto")}
          className={[
            "flex-1 rounded border px-3 py-2 font-mono text-[10px] uppercase tracking-widest transition-all",
            mode === "auto"
              ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.1)] text-[var(--autosar-signal)]"
              : "border-[var(--autosar-border)] text-[var(--autosar-muted)] hover:border-[var(--autosar-accent)]",
            disabled ? "opacity-50 cursor-not-allowed" : "",
          ].join(" ")}
        >
          {mode === "auto" ? "●" : "○"} AUTO
        </button>
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange("step")}
          className={[
            "flex-1 rounded border px-3 py-2 font-mono text-[10px] uppercase tracking-widest transition-all",
            mode === "step"
              ? "border-[var(--autosar-success)] bg-[rgba(0,255,136,0.08)] text-[var(--autosar-success)]"
              : "border-[var(--autosar-border)] text-[var(--autosar-muted)] hover:border-[var(--autosar-accent)]",
            disabled ? "opacity-50 cursor-not-allowed" : "",
          ].join(" ")}
        >
          {mode === "step" ? "●" : "○"} STEP
        </button>
      </div>
    </div>
  );
}
