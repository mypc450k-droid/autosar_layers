interface ArchitectureShiftVisualProps {
  show: boolean;
  onToggle: () => void;
}

export function ArchitectureShiftVisual({
  show,
  onToggle,
}: ArchitectureShiftVisualProps) {
  return (
    <div className="autosar-panel rounded-lg p-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          Component vs Layered Style
        </h4>
        <button
          type="button"
          onClick={onToggle}
          className="rounded border border-[var(--autosar-border)] px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-accent)] hover:border-[var(--autosar-signal)]"
        >
          {show ? "Hide shift" : "Show architecture shift"}
        </button>
      </div>

      {show && (
        <pre className="mt-3 rounded border border-[var(--autosar-violet)]/30 bg-[var(--autosar-panel-elevated)] p-3 font-mono text-[10px] leading-relaxed text-[var(--autosar-muted)] panel-enter">
          {"        COMPONENT STYLE\n"}
          {"   ┌─────────────┐\n"}
          {"   │    SWC1     │\n"}
          {"   └──────┬──────┘\n"}
          {"          │\n"}
          {"         RTE\n"}
          {"══════════════════════════════\n"}
          {"          │\n"}
          {"          ▼\n"}
          {"     LAYERED STYLE\n"}
          {"          │\n"}
          {"         BSW\n"}
          {"          │\n"}
          {"         MCAL"}
        </pre>
      )}
      <p className="mt-2 text-[10px] text-[var(--autosar-muted)]">
        Above RTE: component style. Below RTE: layered style (AUTOSAR Classic
        Platform architecture document).
      </p>
    </div>
  );
}
