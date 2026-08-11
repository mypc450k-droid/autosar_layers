import { SIGNAL_PATH, AUTOSAR_NODES } from "@/lib/autosar/architecture";
import { getSignalStatus } from "@/lib/autosar/simulation";
import { getSignalLocationLabel } from "@/lib/autosar/swc-studio-simulation";
import { SWC1_DEFINITION } from "@/lib/autosar/swc1-studio-data";
import type {
  LampValue,
  SignalPathNodeId,
  SimulationState,
  StudioSignalLocation,
} from "@/lib/autosar/types";

interface SignalInspectorProps {
  lampRequest: LampValue;
  lampCommand: LampValue;
  currentNodeId: SignalPathNodeId | null;
  simulationState: SimulationState;
  studioOpen?: boolean;
  studioSignalLocation?: StudioSignalLocation;
}

const PATH_SHORT_NAMES: Partial<Record<SignalPathNodeId, string>> = {
  "bsw-services": "BSW",
  "ecu-abstraction": "ECU Abstraction",
  microcontroller: "MCU",
  "cabin-lamp": "Lamp",
};

function getStudioSignalDetail(
  studioOpen: boolean,
  studioSignalLocation: StudioSignalLocation | undefined,
  lampRequest: LampValue,
  lampCommand: LampValue
) {
  if (!studioOpen) return null;

  const requestSignal = SWC1_DEFINITION.signals.find((s) => s.id === "lamp_request");
  const commandSignal = SWC1_DEFINITION.signals.find((s) => s.id === "lamp_command");

  const focusRequest =
    studioSignalLocation === "driver" ||
    studioSignalLocation === "r-port" ||
    studioSignalLocation === "swc1" ||
    studioSignalLocation === "swc1_main";

  if (focusRequest && requestSignal) {
    return {
      signal: requestSignal.name,
      value: lampRequest,
      type: requestSignal.type,
      origin: requestSignal.origin,
      destination: requestSignal.destination,
      currentLocation: getSignalLocationLabel(studioSignalLocation ?? "r-port"),
    };
  }

  if (commandSignal) {
    return {
      signal: commandSignal.name,
      value: lampCommand,
      type: commandSignal.type,
      origin: commandSignal.origin,
      destination: commandSignal.destination,
      currentLocation: getSignalLocationLabel(
        studioSignalLocation === "rte" ? "rte" : studioSignalLocation ?? "p-port"
      ),
    };
  }

  return null;
}

export function SignalInspector({
  lampRequest,
  lampCommand,
  currentNodeId,
  simulationState,
  studioOpen = false,
  studioSignalLocation = null,
}: SignalInspectorProps) {
  const currentIndex =
    currentNodeId !== null ? SIGNAL_PATH.indexOf(currentNodeId) : -1;
  const signalStatus = getSignalStatus(simulationState, lampCommand);
  const studioDetail = getStudioSignalDetail(
    studioOpen,
    studioSignalLocation,
    lampRequest,
    lampCommand
  );

  return (
    <aside className="panel-enter">
      <div className="autosar-panel autosar-panel-glow rounded-lg p-4">
        <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--autosar-muted)]">
          Live Signal Inspector
        </h3>

        {studioDetail && (
          <div className="mb-4 rounded border border-[var(--autosar-violet)]/30 bg-[rgba(139,92,246,0.06)] p-3">
            <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-violet)]">
              SWC1 Studio focus
            </p>
            <dl className="space-y-2 font-mono text-xs">
              <div>
                <dt className="text-[10px] uppercase text-[var(--autosar-muted)]">Signal</dt>
                <dd>{studioDetail.signal}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-[var(--autosar-muted)]">Value</dt>
                <dd className="text-[var(--autosar-signal)]">{studioDetail.value}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-[var(--autosar-muted)]">Type</dt>
                <dd>{studioDetail.type}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-[var(--autosar-muted)]">Origin</dt>
                <dd>{studioDetail.origin}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-[var(--autosar-muted)]">Destination</dt>
                <dd>{studioDetail.destination}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase text-[var(--autosar-muted)]">Current Location</dt>
                <dd className="text-[var(--autosar-accent)]">{studioDetail.currentLocation}</dd>
              </div>
            </dl>
          </div>
        )}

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
              {studioOpen && studioSignalLocation
                ? getSignalLocationLabel(studioSignalLocation)
                : currentNodeId
                  ? AUTOSAR_NODES[currentNodeId].name
                  : "—"}
            </dd>
          </div>
          {signalStatus && !studioOpen && (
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
              const isCurrent = currentIndex === index && !studioOpen;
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
