import type { ExecutionMode, LampValue, SimulationState } from "@/lib/autosar/types";
import { DriverControl } from "./DriverControl";
import { ExecutionModeSelector } from "./ExecutionModeSelector";

interface ContextPanelProps {
  lampRequest: LampValue;
  lampCommand: LampValue;
  simulationState: SimulationState;
  simulationActive: boolean;
  executionMode: ExecutionMode;
  autoRunning: boolean;
  canRun: boolean;
  canStep: boolean;
  onToggleRequest: () => void;
  onRun: () => void;
  onStep: () => void;
  onReset: () => void;
  onExecutionModeChange: (mode: ExecutionMode) => void;
}

function getSwc1Status(
  state: SimulationState,
  autoRunning: boolean
): string {
  if (autoRunning) return "RUNNING";
  if (state === "completed") return "COMPLETED";
  if (state === "idle") return "READY";
  return "RUNNING";
}

export function ContextPanel({
  lampRequest,
  lampCommand,
  simulationState,
  simulationActive,
  executionMode,
  autoRunning,
  canRun,
  canStep,
  onToggleRequest,
  onRun,
  onStep,
  onReset,
  onExecutionModeChange,
}: ContextPanelProps) {
  const status = getSwc1Status(simulationState, autoRunning);
  const modeSwitchDisabled =
    autoRunning ||
    (simulationState !== "idle" && simulationState !== "completed");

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

      <ExecutionModeSelector
        mode={executionMode}
        onChange={onExecutionModeChange}
        disabled={modeSwitchDisabled}
      />

      <DriverControl
        lampRequest={lampRequest}
        disabled={simulationActive}
        onToggle={onToggleRequest}
      />

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={onRun}
          disabled={!canRun}
          className="neon-btn-run flex-1 rounded-md px-4 py-3 font-mono text-sm font-semibold tracking-wide disabled:opacity-40 disabled:cursor-not-allowed"
          aria-label="Run signal simulation"
        >
          {autoRunning ? "▶ RUNNING…" : "▶ RUN SIGNAL"}
        </button>
        <button
          type="button"
          onClick={onStep}
          disabled={!canStep}
          className="flex-1 rounded-md border border-[var(--autosar-success)] px-4 py-3 font-mono text-sm font-semibold tracking-wide text-[var(--autosar-success)] transition-all hover:bg-[rgba(0,255,136,0.08)] disabled:opacity-40 disabled:cursor-not-allowed disabled:border-[var(--autosar-border)] disabled:text-[var(--autosar-muted)]"
          aria-label="Step simulation forward one state"
        >
          ⏭ STEP
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-md border border-[var(--autosar-border)] px-4 py-3 font-mono text-sm text-[var(--autosar-muted)] transition-all hover:border-[var(--autosar-accent)] hover:text-[var(--autosar-text)]"
          aria-label="Reset simulation"
        >
          ↻ RESET
        </button>
      </div>

      <p className="font-mono text-[10px] leading-relaxed text-[var(--autosar-muted)]">
        Conceptual simulation — timing simplified for learning. Use STEP to
        advance one layer at a time, or AUTO to run the full journey.
      </p>
    </aside>
  );
}
