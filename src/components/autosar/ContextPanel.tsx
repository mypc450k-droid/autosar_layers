import type { LampValue, SimulationState } from "@/lib/autosar/types";
import { DriverControl } from "./DriverControl";

interface ContextPanelProps {
  lampRequest: LampValue;
  lampCommand: LampValue;
  simulationState: SimulationState;
  simulationActive: boolean;
  canRun: boolean;
  onToggleRequest: () => void;
  onRun: () => void;
  onReset: () => void;
}

function getSwc1Status(state: SimulationState): string {
  if (state === "completed") return "COMPLETED";
  if (state === "idle") return "READY";
  return "RUNNING";
}

export function ContextPanel({
  lampRequest,
  lampCommand,
  simulationState,
  simulationActive,
  canRun,
  onToggleRequest,
  onRun,
  onReset,
}: ContextPanelProps) {
  const status = getSwc1Status(simulationState);

  return (
    <aside className="panel-enter space-y-4">
      <div className="autosar-panel autosar-panel-glow rounded-lg p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--autosar-accent)] shadow-[0_0_8px_var(--autosar-glow)]" />
          <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
            Context
          </h2>
        </div>

        <div className="rounded-md border border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)] p-3">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
            Application
          </p>
          <h3 className="mt-1 font-mono text-lg font-semibold text-[var(--autosar-text)]">
            SWC1
          </h3>
          <p className="font-mono text-[11px] text-[var(--autosar-muted)]">
            Application Software Component
          </p>

          <dl className="mt-3 space-y-1.5 font-mono text-[11px]">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--autosar-muted)]">Runnable</dt>
              <dd className="text-[var(--autosar-text)]">SWC1_Main</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--autosar-muted)]">Input</dt>
              <dd className="text-[var(--autosar-accent)]">LampRequest</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--autosar-muted)]">Output</dt>
              <dd className="text-[var(--autosar-accent)]">LampCommand</dd>
            </div>
            <div className="flex justify-between gap-2 border-t border-[var(--autosar-border-dim)] pt-2">
              <dt className="text-[var(--autosar-muted)]">Status</dt>
              <dd
                className={
                  status === "RUNNING"
                    ? "text-[var(--autosar-signal)]"
                    : status === "COMPLETED"
                      ? "text-[var(--autosar-success)]"
                      : "text-[var(--autosar-muted)]"
                }
              >
                {status}
              </dd>
            </div>
          </dl>

          <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
            <div className="rounded border border-[var(--autosar-border-dim)] px-2 py-1.5">
              <span className="text-[var(--autosar-muted)]">LampRequest </span>
              <span className="text-[var(--autosar-accent)]">{lampRequest}</span>
            </div>
            <div className="rounded border border-[var(--autosar-border-dim)] px-2 py-1.5">
              <span className="text-[var(--autosar-muted)]">LampCommand </span>
              <span className="text-[var(--autosar-signal)]">{lampCommand}</span>
            </div>
          </div>
        </div>
      </div>

      <DriverControl
        lampRequest={lampRequest}
        disabled={simulationActive}
        onToggle={onToggleRequest}
      />

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onRun}
          disabled={!canRun}
          className="neon-btn-run flex-1 rounded-md px-4 py-3 font-mono text-sm font-semibold tracking-wide"
          aria-label="Run signal simulation"
        >
          ▶ RUN SIGNAL
        </button>
        <button
          type="button"
          onClick={onReset}
          disabled={simulationActive}
          className="rounded-md border border-[var(--autosar-border)] px-4 py-3 font-mono text-sm text-[var(--autosar-muted)] transition-all hover:border-[var(--autosar-accent)] hover:text-[var(--autosar-text)] disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Reset simulation"
        >
          ↻ RESET
        </button>
      </div>

      <p className="font-mono text-[10px] leading-relaxed text-[var(--autosar-muted)]">
        Conceptual simulation — timing simplified for learning. Click any
        architecture layer for details.
      </p>
    </aside>
  );
}
