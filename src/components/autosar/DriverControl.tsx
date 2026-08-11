import type { LampValue } from "@/lib/autosar/types";

interface DriverControlProps {
  lampRequest: LampValue;
  disabled: boolean;
  onToggle: () => void;
}

export function DriverControl({
  lampRequest,
  disabled,
  onToggle,
}: DriverControlProps) {
  const isOn = lampRequest === "ON";

  return (
    <div className="autosar-panel rounded-lg p-4">
      <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
        Driver Request
      </h3>
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        className={[
          "w-full rounded-md border-2 px-4 py-4 font-mono text-lg font-semibold tracking-widest transition-all duration-300",
          isOn
            ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.08)] text-[var(--autosar-signal)] shadow-[0_0_20px_rgba(0,212,255,0.15)]"
            : "border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)] text-[var(--autosar-muted)]",
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "hover:border-[var(--autosar-accent)]",
        ].join(" ")}
        aria-pressed={isOn}
        aria-label={`Driver request ${lampRequest}`}
      >
        {lampRequest}
      </button>
      <p className="mt-2 font-mono text-[10px] text-[var(--autosar-muted)]">
        Toggle ON, then run signal trace.
      </p>
    </div>
  );
}
