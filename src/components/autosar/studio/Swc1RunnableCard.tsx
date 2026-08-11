import type { LampValue } from "@/lib/autosar/types";
import { SWC1_DEFINITION } from "@/lib/autosar/swc1-studio-data";
import { getExecutionStateLabel } from "@/lib/autosar/swc-studio-simulation";
import type { RunnableExecutionState } from "@/lib/autosar/types";

interface Swc1RunnableCardProps {
  lampRequest: LampValue;
  executionState: RunnableExecutionState;
  isExecuting: boolean;
  onExecute: () => void;
}

export function Swc1RunnableCard({
  lampRequest,
  executionState,
  isExecuting,
  onExecute,
}: Swc1RunnableCardProps) {
  const runnable = SWC1_DEFINITION.runnables[0];

  return (
    <div className="rounded-lg border border-[var(--autosar-signal)]/40 bg-[rgba(0,212,255,0.04)] p-4">
      <div className="flex items-center justify-between gap-2">
        <h4 className="font-mono text-sm font-semibold text-[var(--autosar-text)]">
          {runnable.name}
        </h4>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
          Runnable
        </span>
      </div>
      <p className="mt-2 font-mono text-[10px] text-[var(--autosar-signal)]">
        STATUS: {getExecutionStateLabel(executionState)}
      </p>
      <dl className="mt-3 space-y-1 font-mono text-[11px]">
        <div>
          <span className="text-[var(--autosar-muted)]">INPUT </span>
          <span className="text-[var(--autosar-accent)]">
            LampRequest = {lampRequest}
          </span>
        </div>
        <div>
          <span className="text-[var(--autosar-muted)]">PROCESSING </span>
          <span>{runnable.processing}</span>
        </div>
        <div>
          <span className="text-[var(--autosar-muted)]">OUTPUT </span>
          <span className="text-[var(--autosar-signal)]">LampCommand</span>
        </div>
      </dl>
      <button
        type="button"
        onClick={onExecute}
        disabled={isExecuting}
        className="neon-btn-run mt-4 w-full rounded-md px-4 py-2 font-mono text-xs font-semibold disabled:opacity-40"
      >
        ▶ EXECUTE RUNNABLE
      </button>
    </div>
  );
}
