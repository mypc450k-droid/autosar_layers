import { SIGNAL_PATH, AUTOSAR_NODES } from "@/lib/autosar/architecture";
import { getSignalStatus } from "@/lib/autosar/simulation";
import type { LampValue, SignalPathNodeId, SimulationState } from "@/lib/autosar/types";

interface SignalInspectorProps {
  lampCommand: LampValue;
  currentNodeId: SignalPathNodeId | null;
  simulationState: SimulationState;
}

const PATH_SHORT_NAMES: Partial<Record<SignalPathNodeId, string>> = {
  "bsw-services": "BSW",
  "ecu-abstraction": "ECU Abstraction",
  microcontroller: "MCU",
  "cabin-lamp": "Lamp",
};

export function SignalInspector({
  lampCommand,
  currentNodeId,
  simulationState,
}: SignalInspectorProps) {
  const currentIndex =
    currentNodeId !== null ? SIGNAL_PATH.indexOf(currentNodeId) : -1;
  const signalStatus = getSignalStatus(simulationState, lampCommand);

  return (
    <aside className="panel-enter">
      <div className="autosar-panel autosar-panel-glow rounded-lg p-4">
        <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          Live Signal Inspector
        </h3>

        <dl className="space-y-3 font-mono text-xs">
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Signal
            </dt>
            <dd className="mt-0.5 text-[var(--autosar-text)]">LampCommand</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Value
            </dt>
            <dd className="mt-0.5 text-[var(--autosar-signal)]">{lampCommand}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Origin
            </dt>
            <dd className="mt-0.5">SWC1</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
              Current Location
            </dt>
            <dd className="mt-0.5 text-[var(--autosar-accent)]">
              {currentNodeId ? AUTOSAR_NODES[currentNodeId].name : "—"}
            </dd>
          </div>
          {signalStatus && (
            <>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
                  Direction
                </dt>
                <dd className="mt-0.5">{signalStatus.direction}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
                  Next
                </dt>
                <dd className="mt-0.5">{signalStatus.next ?? "—"}</dd>
              </div>
            </>
          )}
        </dl>

        <div className="mt-4 border-t border-[var(--autosar-border-dim)] pt-4">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
            Path
          </p>
          <ul className="space-y-1.5 font-mono text-xs">
            {SIGNAL_PATH.map((nodeId, index) => {
              const shortName =
                PATH_SHORT_NAMES[nodeId] ?? AUTOSAR_NODES[nodeId].name;
              const isPast = currentIndex > index;
              const isCurrent = currentIndex === index;
              const marker = isCurrent ? "● CURRENT" : isPast ? "✓" : "○";

              return (
                <li
                  key={nodeId}
                  className={[
                    "flex items-center justify-between",
                    isCurrent
                      ? "text-[var(--autosar-signal)]"
                      : isPast
                        ? "text-[var(--autosar-success)]"
                        : "text-[var(--autosar-muted)]",
                  ].join(" ")}
                >
                  <span>{shortName}</span>
                  <span className="text-[10px]">{marker}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
