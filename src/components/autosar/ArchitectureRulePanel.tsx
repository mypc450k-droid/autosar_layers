interface ArchitectureRulePanelProps {
  showWhyNot: boolean;
  onToggleWhyNot: () => void;
}

export function ArchitectureRulePanel({
  showWhyNot,
  onToggleWhyNot,
}: ArchitectureRulePanelProps) {
  return (
    <div className="autosar-panel rounded-lg p-4">
      <h3 className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
        Architecture Rule
      </h3>

      <pre className="mb-3 font-mono text-[10px] leading-relaxed text-[var(--autosar-signal)]">
        SWC1{"\n"}  ↓{"\n"}RTE{"\n"}  ↓{"\n"}BSW{"\n"}  ↓{"\n"}MCAL{"\n"}  ↓{"\n"}Hardware
      </pre>

      <p className="mb-3 font-mono text-[10px] text-[var(--autosar-success)]">
        ✓ Higher layers use lower-layer interfaces.
      </p>

      <div className="rounded border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)] p-3">
        <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
          SWC1 ─────<span className="text-[var(--autosar-warning)]">✕</span>────→ Dio
        </p>
        <button
          type="button"
          onClick={onToggleWhyNot}
          className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-accent)] hover:text-[var(--autosar-signal)]"
        >
          {showWhyNot ? "Hide" : "Why not?"}
        </button>
        {showWhyNot && (
          <p className="mt-2 text-xs leading-relaxed text-[var(--autosar-muted)] panel-enter">
            Application software should not directly bypass the RTE and call the
            MCAL driver.
          </p>
        )}
      </div>
    </div>
  );
}
