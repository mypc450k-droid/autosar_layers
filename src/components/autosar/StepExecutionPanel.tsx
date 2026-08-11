import type { StepExecutionDetails } from "@/lib/autosar/types";

interface StepExecutionPanelProps {
  details: StepExecutionDetails | null;
  isIdle: boolean;
}

export function StepExecutionPanel({ details, isIdle }: StepExecutionPanelProps) {
  if (isIdle || !details) {
    return (
      <div className="autosar-panel rounded-lg p-4">
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          Current Execution
        </h3>
        <p className="mt-2 text-xs text-[var(--autosar-muted)]">
          Set Driver Request to ON, then use STEP or RUN SIGNAL.
        </p>
      </div>
    );
  }

  const progress = (details.stepNumber / details.totalSteps) * 100;

  return (
    <div className="autosar-panel autosar-panel-glow rounded-lg border-[var(--autosar-success)]/30 p-4 panel-enter">
      <h3 className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-success)]">
        ● Current Execution
      </h3>

      <div className="mt-3">
        <div className="flex justify-between font-mono text-[10px] text-[var(--autosar-muted)]">
          <span>STEP {details.stepNumber} / {details.totalSteps}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-1 h-2 rounded-full bg-[var(--autosar-panel-elevated)]">
          <div
            className="h-full rounded-full bg-[var(--autosar-success)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {details.justCompleted && (
        <div className="mt-3 rounded border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)] p-2">
          <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
            Just Completed
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--autosar-success)]">
            {details.justCompleted}
          </p>
        </div>
      )}

      <h4 className="mt-4 font-mono text-base font-semibold text-[var(--autosar-text)]">
        {details.title}
      </h4>

      <section className="mt-3">
        <p className="font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-muted)]">
          What is happening?
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--autosar-muted)]">
          {details.explanation}
        </p>
      </section>

      <dl className="mt-3 space-y-2 font-mono text-xs">
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Signal</dt>
          <dd>{details.signal}</dd>
        </div>
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Value</dt>
          <dd className="text-[var(--autosar-signal)]">
            {details.displayValue ?? details.value}
          </dd>
        </div>
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Action</dt>
          <dd>{details.action}</dd>
        </div>
        {details.moduleHint && (
          <div>
            <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Module</dt>
            <dd>{details.moduleHint}</dd>
          </div>
        )}
        {details.resourceHint && (
          <div>
            <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Resource</dt>
            <dd>{details.resourceHint}</dd>
          </div>
        )}
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-violet)]">Why?</dt>
          <dd className="text-[var(--autosar-muted)]">{details.why}</dd>
        </div>
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Next</dt>
          <dd>{details.nextStepTitle ?? "—"}</dd>
        </div>
      </dl>

      <p className="mt-3 font-mono text-[9px] text-[var(--autosar-warning)]">
        Educational simulation
      </p>
    </div>
  );
}
