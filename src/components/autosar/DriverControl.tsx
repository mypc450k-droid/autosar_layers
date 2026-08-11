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
  return (
    <div className="autosar-panel rounded-lg p-4">
      <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--autosar-muted)]">
        Driver Input
      </h3>
      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        className={[
          "w-full rounded-md border px-4 py-3 font-mono text-sm transition-all",
          lampRequest === "ON"
            ? "border-[var(--autosar-signal)] bg-[var(--autosar-signal)]/10 text-[var(--autosar-signal)]"
            : "border-[var(--autosar-border)] bg-[var(--autosar-surface)] text-[var(--autosar-text)]",
          disabled ? "opacity-50 cursor-not-allowed" : "hover:border-[var(--autosar-accent)]",
        ].join(" ")}
      >
        Driver Request: {lampRequest}
      </button>
      <p className="mt-2 text-xs text-[var(--autosar-muted)]">
        Set request to ON, then run the signal trace.
      </p>
    </div>
  );
}
