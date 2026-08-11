import type { RunnableExecutionState } from "@/lib/autosar/types";
import { getExecutionStateLabel } from "@/lib/autosar/swc-studio-simulation";

const STATES: RunnableExecutionState[] = [
  "idle",
  "triggered",
  "running",
  "output_generated",
  "completed",
];

export function Swc1StateMachine({
  executionState,
}: {
  executionState: RunnableExecutionState;
}) {
  const currentIndex = STATES.indexOf(executionState);

  return (
    <div className="autosar-panel rounded-lg p-4">
      <h4 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
        Execution State
      </h4>
      <ul className="space-y-1 font-mono text-[11px]">
        {STATES.map((state, index) => {
          const isCurrent = index === currentIndex;
          const isPast = index < currentIndex;
          return (
            <li
              key={state}
              className={[
                isCurrent ? "text-[var(--autosar-signal)]" : "",
                isPast ? "text-[var(--autosar-success)]" : "text-[var(--autosar-muted)]",
              ].join(" ")}
            >
              {getExecutionStateLabel(state)}
              {isCurrent && " ●"}
              {isPast && " ✓"}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
