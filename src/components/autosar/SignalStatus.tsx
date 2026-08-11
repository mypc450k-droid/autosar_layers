import { getSignalStatus } from "@/lib/autosar/simulation";
import type { LampValue, SimulationState } from "@/lib/autosar/types";

interface SignalStatusProps {
  simulationState: SimulationState;
  lampCommand: LampValue;
  stepIndex?: number;
}

export function SignalStatus({
  simulationState,
  lampCommand,
  stepIndex = -1,
}: SignalStatusProps) {
  const status = getSignalStatus(simulationState, lampCommand, stepIndex);

  if (!status) {
    return (
      <div className="autosar-panel rounded-lg p-4">
        <h3 className="mb-2 font-mono text-xs uppercase tracking-widest text-[var(--autosar-muted)]">
          Signal Flow
        </h3>
        <p className="text-sm text-[var(--autosar-muted)]">
          Waiting — set Driver Request to ON and run the signal.
        </p>
      </div>
    );
  }

  return (
    <div className="autosar-panel rounded-lg p-4">
      <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--autosar-muted)]">
        Signal Flow
      </h3>
      <dl className="space-y-2 font-mono text-xs">
        <div className="flex justify-between gap-4">
          <dt className="text-[var(--autosar-muted)]">Current component</dt>
          <dd className="text-[var(--autosar-accent)]">{status.currentComponent}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[var(--autosar-muted)]">Signal</dt>
          <dd>{status.signal}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[var(--autosar-muted)]">Value</dt>
          <dd className="text-[var(--autosar-signal)]">{status.value}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[var(--autosar-muted)]">Direction</dt>
          <dd>{status.direction}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-[var(--autosar-muted)]">Next</dt>
          <dd>{status.next ?? "—"}</dd>
        </div>
      </dl>
    </div>
  );
}
