import type { LampValue } from "@/lib/autosar/types";

interface RtePlaygroundPanelProps {
  lampCommand: LampValue;
  revealRte: boolean;
  onToggleReveal: () => void;
  isActive: boolean;
}

export function RtePlaygroundPanel({
  lampCommand,
  revealRte,
  onToggleReveal,
  isActive,
}: RtePlaygroundPanelProps) {
  return (
    <div
      className={[
        "autosar-panel rounded-lg p-4 transition-all",
        isActive ? "border-[var(--autosar-signal)] shadow-[0_0_16px_rgba(0,212,255,0.15)]" : "",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-mono text-sm font-semibold text-[var(--autosar-text)]">RTE</h4>
        <button
          type="button"
          onClick={onToggleReveal}
          className="rounded border border-[var(--autosar-border)] px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-accent)] hover:border-[var(--autosar-signal)]"
        >
          {revealRte ? "Hide RTE" : "Reveal RTE"}
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[var(--autosar-muted)]">
        Provides communication services to AUTOSAR Software Components.
      </p>
      <p className="mt-1 font-mono text-[9px] text-[var(--autosar-warning)]">
        Educational simulation
      </p>

      <dl className="mt-4 space-y-2 font-mono text-[11px]">
        <div>
          <dt className="text-[var(--autosar-muted)]">SWC1 OUTPUT</dt>
          <dd className="text-[var(--autosar-signal)]">LampCommand = {lampCommand}</dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-muted)]">RTE ACTION</dt>
          <dd>Route application communication</dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-muted)]">NEXT</dt>
          <dd>ECU / BSW path</dd>
        </div>
      </dl>

      {revealRte && (
        <pre className="mt-4 rounded border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)] p-3 font-mono text-[10px] leading-relaxed text-[var(--autosar-signal)] panel-enter">
          SWC1{"\n"}  │{"\n"}  ▼{"\n"}RTE{"\n"}  │{"\n"}  ├── Application communication{"\n"}  ├── Component connection{"\n"}  └── Lower AUTOSAR interaction{"\n"}       │{"\n"}       ▼{"\n"}      BSW
        </pre>
      )}
    </div>
  );
}
