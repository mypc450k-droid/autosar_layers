import type { LampValue, StudioSignalLocation } from "@/lib/autosar/types";
import { SWC1_DEFINITION } from "@/lib/autosar/swc1-studio-data";

function isLocationActive(
  location: StudioSignalLocation,
  active: StudioSignalLocation
): boolean {
  return location === active;
}

export function Swc1ComponentVisual({
  lampRequest,
  lampCommand,
  signalLocation,
  executionState,
}: {
  lampRequest: LampValue;
  lampCommand: LampValue;
  signalLocation: StudioSignalLocation;
  executionState: string;
}) {
  const rPort = SWC1_DEFINITION.ports.find((p) => p.portKind === "receive");
  const pPort = SWC1_DEFINITION.ports.find((p) => p.portKind === "provide");
  const iface = SWC1_DEFINITION.interfaces[0];

  return (
    <div className="relative mx-auto max-w-2xl">
      <p className="mb-2 text-center font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-warning)]">
        Educational simulation — ports & interface
      </p>

      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
        {/* R-Port */}
        <div
          className={[
            "rounded border px-3 py-4 text-center transition-all",
            isLocationActive("r-port", signalLocation) || isLocationActive("driver", signalLocation)
              ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.1)] shadow-[0_0_16px_rgba(0,212,255,0.2)]"
              : "border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)]",
          ].join(" ")}
        >
          <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">R-Port</p>
          <p className="font-mono text-[9px] text-[var(--autosar-violet)]">RECEIVE</p>
          <p className="mt-1 font-mono text-xs font-semibold">{rPort?.name}</p>
          <p className="font-mono text-[10px] text-[var(--autosar-accent)]">
            {lampRequest}
          </p>
        </div>

        {/* SWC1 body */}
        <div
          className={[
            "relative rounded-lg border-2 p-4 transition-all",
            isLocationActive("swc1", signalLocation) ||
            isLocationActive("swc1_main", signalLocation)
              ? "border-[var(--autosar-signal)] shadow-[0_0_24px_rgba(0,212,255,0.25)]"
              : "border-[var(--autosar-signal)]/50",
          ].join(" ")}
        >
          <div className="text-center">
            <h3 className="font-mono text-lg font-semibold text-[var(--autosar-text)]">
              SWC1
            </h3>
            <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
              Application Software Component
            </p>
          </div>

          <div className="mt-3 rounded border border-[var(--autosar-border-dim)] bg-[var(--autosar-panel-elevated)] p-3 font-mono text-[11px]">
            <p className="text-[var(--autosar-muted)]">Runnable</p>
            <p className="text-[var(--autosar-text)]">SWC1_Main</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div>
                <span className="text-[var(--autosar-muted)]">In </span>
                <span className="text-[var(--autosar-accent)]">LampRequest</span>
              </div>
              <div>
                <span className="text-[var(--autosar-muted)]">Out </span>
                <span className="text-[var(--autosar-signal)]">LampCommand</span>
              </div>
            </div>
            <p className="mt-2 text-[10px] text-[var(--autosar-muted)]">
              {executionState}
            </p>
          </div>

          {/* Interface below SWC */}
          <div
            className={[
              "mt-3 rounded border px-2 py-2 text-center transition-all",
              isLocationActive("interface", signalLocation)
                ? "border-[var(--autosar-violet)] bg-[rgba(139,92,246,0.1)]"
                : "border-[var(--autosar-border-dim)]",
            ].join(" ")}
          >
            <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              AUTOSAR Interface
            </p>
            <p className="font-mono text-[10px] text-[var(--autosar-violet)]">
              {iface.name}
            </p>
            <p className="font-mono text-[9px] text-[var(--autosar-warning)]">
              Fictional learning example
            </p>
            <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
              {iface.dataElements.join(" · ")}
            </p>
          </div>
        </div>

        {/* P-Port */}
        <div
          className={[
            "rounded border px-3 py-4 text-center transition-all",
            isLocationActive("p-port", signalLocation)
              ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.1)] shadow-[0_0_16px_rgba(0,212,255,0.2)]"
              : "border-[var(--autosar-border)] bg-[var(--autosar-panel-elevated)]",
          ].join(" ")}
        >
          <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">P-Port</p>
          <p className="font-mono text-[9px] text-[var(--autosar-violet)]">PROVIDE</p>
          <p className="mt-1 font-mono text-xs font-semibold">{pPort?.name}</p>
          <p className="font-mono text-[10px] text-[var(--autosar-signal)]">
            {lampCommand}
          </p>
        </div>
      </div>

      {/* Flow arrows */}
      <div className="mt-4 flex justify-center gap-8 font-mono text-[10px] text-[var(--autosar-muted)]">
        <span>Driver → R-Port → SWC1 → P-Port → RTE</span>
      </div>
      {signalLocation && (
        <p className="mt-2 text-center font-mono text-[10px] text-[var(--autosar-signal)]">
          ● Signal at: {signalLocation.replace("_", " ")}
        </p>
      )}
    </div>
  );
}
