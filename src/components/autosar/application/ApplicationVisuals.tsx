import type { ApplicationJourneyFocusId } from "@/lib/autosar/types";

function phaseClass(phase: "none" | "pending" | "current" | "completed"): string {
  if (phase === "current") return "autosar-layer-exec-current";
  if (phase === "completed") return "autosar-layer-completed";
  if (phase === "pending") return "autosar-layer-pending";
  return "";
}

interface FocusBoxProps {
  label: string;
  phase: "none" | "pending" | "current" | "completed";
  accent?: "purple" | "cyan" | "amber" | "green";
  onClick?: () => void;
  className?: string;
}

function FocusBox({
  label,
  phase,
  accent = "purple",
  onClick,
  className = "",
}: FocusBoxProps) {
  const accentBorder =
    accent === "amber"
      ? "border-[var(--autosar-warning)]"
      : accent === "cyan"
        ? "border-[var(--autosar-signal)]"
        : accent === "green"
          ? "border-[var(--autosar-success)]"
          : "border-[var(--autosar-violet)]";

  const base = onClick ? "cursor-pointer hover:brightness-110" : "";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={[
        "autosar-layer-block rounded-lg px-4 py-3 text-center font-mono text-sm transition-all",
        accentBorder,
        phaseClass(phase),
        base,
        className,
        !onClick ? "cursor-default" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
      {phase === "current" && (
        <span className="mt-1 block text-[9px] text-[var(--autosar-success)]">
          ● CURRENT
        </span>
      )}
      {phase === "completed" && (
        <span className="mt-1 block text-[9px] text-[var(--autosar-success)]">✓</span>
      )}
    </button>
  );
}

export function getFocusPhase(
  focusId: ApplicationJourneyFocusId | null,
  currentFocus: ApplicationJourneyFocusId | null,
  journeyStepIndex: number,
  target: ApplicationJourneyFocusId
): "none" | "pending" | "current" | "completed" {
  if (journeyStepIndex < 0) return "none";
  if (currentFocus === target) return "current";
  const order: ApplicationJourneyFocusId[] = [
    "driver",
    "lamp_request",
    "swc1_main",
    "lamp_command",
    "pport_lamp_command",
    "rte_boundary",
  ];
  const currentIdx = order.indexOf(currentFocus ?? "driver");
  const targetIdx = order.indexOf(target);
  if (targetIdx < 0) return "none";
  if (currentIdx > targetIdx) return "completed";
  if (currentIdx === targetIdx) return "current";
  return "pending";
}

interface ApplicationLayerMapProps {
  journeyStepIndex: number;
  focusId: ApplicationJourneyFocusId | null;
  onSelectSwc1: () => void;
  onSelectSensor: () => void;
  onSelectActuator: () => void;
  onSelectComplexDriver: () => void;
}

export function ApplicationLayerMap({
  journeyStepIndex,
  focusId,
  onSelectSwc1,
  onSelectSensor,
  onSelectActuator,
  onSelectComplexDriver,
}: ApplicationLayerMapProps) {
  const swcPhase =
    focusId === "swc1_main" || focusId === "lamp_request" || focusId === "lamp_command"
      ? "current"
      : journeyStepIndex >= 6
        ? "completed"
        : journeyStepIndex >= 0
          ? "pending"
          : "none";

  return (
    <div className="space-y-6">
      <p className="text-center font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--autosar-muted)]">
        Application Layer
      </p>

      <div className="flex flex-col items-center gap-4">
        <FocusBox
          label="SWC1"
          phase={swcPhase}
          accent="purple"
          onClick={onSelectSwc1}
          className="w-full max-w-md"
        />
        <p className="text-center font-mono text-[10px] text-[var(--autosar-muted)]">
          Application Logic
        </p>

        <div className="flex flex-col items-center text-[var(--autosar-muted)]">
          <div className="h-6 w-0.5 bg-[var(--autosar-signal)]" />
          <span className="font-mono text-[10px] text-[var(--autosar-signal)]">
            AUTOSAR Interface
          </span>
          <div className="h-6 w-0.5 bg-[var(--autosar-signal)]" />
          <span className="font-mono text-[10px]">▼</span>
        </div>

        <FocusBox
          label="RTE"
          phase={getFocusPhase(focusId, focusId, journeyStepIndex, "rte_boundary")}
          accent="cyan"
          className="w-full max-w-xs opacity-80"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <FocusBox
          label="Sensor SW-C"
          phase="none"
          accent="purple"
          onClick={onSelectSensor}
        />
        <FocusBox
          label="Actuator SW-C"
          phase="none"
          accent="purple"
          onClick={onSelectActuator}
        />
      </div>

      <div className="rounded-lg border border-dashed border-[var(--autosar-warning)]/50 bg-[rgba(245,158,11,0.05)] p-4">
        <FocusBox
          label="Complex Driver"
          phase="none"
          accent="amber"
          onClick={onSelectComplexDriver}
          className="w-full border-[var(--autosar-warning)]"
        />
        <p className="mt-2 text-center font-mono text-[9px] text-[var(--autosar-warning)]">
          Special-purpose — not a normal application SW-C
        </p>
      </div>
    </div>
  );
}

interface Swc1InternalDiagramProps {
  lampRequest: string;
  lampCommand: string;
  focusId: ApplicationJourneyFocusId | null;
  journeyStepIndex: number;
  onSelectRunnable: () => void;
  onSelectLampRequest: () => void;
  onSelectLampCommand: () => void;
  onSelectRPort: () => void;
  onSelectPPort: () => void;
}

export function Swc1InternalDiagram({
  lampRequest,
  lampCommand,
  focusId,
  journeyStepIndex,
  onSelectRunnable,
  onSelectLampRequest,
  onSelectLampCommand,
  onSelectRPort,
  onSelectPPort,
}: Swc1InternalDiagramProps) {
  const runnablePhase = getFocusPhase(focusId, focusId, journeyStepIndex, "swc1_main");
  const inputPhase = getFocusPhase(focusId, focusId, journeyStepIndex, "lamp_request");
  const outputPhase = getFocusPhase(focusId, focusId, journeyStepIndex, "lamp_command");

  return (
    <div className="rounded-lg border border-[var(--autosar-violet)]/40 bg-[rgba(139,92,246,0.06)] p-4">
      <h4 className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-[var(--autosar-violet)]">
        SWC1 Internal View
      </h4>
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] items-center">
        <button
          type="button"
          onClick={onSelectLampRequest}
          className={[
            "rounded border px-3 py-2 font-mono text-xs text-left",
            phaseClass(inputPhase),
            "border-[var(--autosar-violet)]/50",
          ].join(" ")}
        >
          <span className="text-[9px] uppercase text-[var(--autosar-muted)]">Input</span>
          <div className="text-[var(--autosar-accent)]">LampRequest</div>
          <div className="text-[10px]">{lampRequest}</div>
        </button>

        <div className="hidden sm:flex flex-col items-center font-mono text-[10px] text-[var(--autosar-muted)]">
          <button type="button" onClick={onSelectRPort} className="text-[var(--autosar-signal)]">
            R-Port ◄
          </button>
        </div>

        <button
          type="button"
          onClick={onSelectLampCommand}
          className={[
            "rounded border px-3 py-2 font-mono text-xs text-left",
            phaseClass(outputPhase),
            "border-[var(--autosar-violet)]/50",
          ].join(" ")}
        >
          <span className="text-[9px] uppercase text-[var(--autosar-muted)]">Output</span>
          <div className="text-[var(--autosar-signal)]">LampCommand</div>
          <div className="text-[10px]">{lampCommand}</div>
        </button>
      </div>

      <div className="mt-4 flex flex-col items-center">
        <div className="h-4 w-0.5 bg-[var(--autosar-border)]" />
        <button
          type="button"
          onClick={onSelectRunnable}
          className={[
            "mt-2 w-full max-w-xs rounded-lg border px-4 py-3 font-mono text-sm",
            phaseClass(runnablePhase),
            "border-[var(--autosar-violet)]",
          ].join(" ")}
        >
          SWC1_Main
          <span className="block text-[10px] text-[var(--autosar-muted)]">Runnable</span>
        </button>
        <div className="mt-2 flex gap-4 font-mono text-[10px]">
          <button type="button" onClick={onSelectPPort} className="text-[var(--autosar-signal)]">
            P-Port ►
          </button>
        </div>
      </div>
      <p className="mt-3 text-center font-mono text-[9px] text-[var(--autosar-warning)]">
        Educational simulation
      </p>
    </div>
  );
}

interface PortDiagramProps {
  onSelectRPort: () => void;
  onSelectPPort: () => void;
}

export function PortDiagram({ onSelectRPort, onSelectPPort }: PortDiagramProps) {
  return (
    <div className="rounded-lg border border-[var(--autosar-signal)]/30 p-4">
      <div className="flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={onSelectRPort}
          className="font-mono text-xs text-[var(--autosar-signal)] hover:underline"
        >
          R-Port ◄────
        </button>
        <div className="rounded border border-[var(--autosar-violet)] px-6 py-4 font-mono text-sm text-[var(--autosar-violet)]">
          SWC1
        </div>
        <button
          type="button"
          onClick={onSelectPPort}
          className="font-mono text-xs text-[var(--autosar-signal)] hover:underline"
        >
          ────► P-Port
        </button>
      </div>
      <dl className="mt-4 space-y-2 font-mono text-xs">
        <div>
          <dt className="text-[var(--autosar-signal)]">R-Port</dt>
          <dd className="text-[var(--autosar-muted)]">
            Used by the component to receive information. (Educational simulation)
          </dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-signal)]">P-Port</dt>
          <dd className="text-[var(--autosar-muted)]">
            Used by the component to provide information. (Educational simulation)
          </dd>
        </div>
      </dl>
    </div>
  );
}

interface BoundaryDiagramProps {
  onSelectBoundary: () => void;
}

export function BoundaryDiagram({ onSelectBoundary }: BoundaryDiagramProps) {
  return (
    <button
      type="button"
      onClick={onSelectBoundary}
      className="w-full rounded-lg border border-[var(--autosar-signal)]/40 p-4 text-left transition hover:bg-[rgba(0,212,255,0.04)]"
    >
      <p className="mb-3 font-mono text-[10px] uppercase text-[var(--autosar-success)]">
        Above RTE — Component Style
      </p>
      <div className="flex flex-wrap gap-2 font-mono text-[10px]">
        {["SWC1", "SWC2", "Sensor SW-C", "Actuator SW-C"].map((n) => (
          <span
            key={n}
            className="rounded border border-[var(--autosar-violet)]/50 px-2 py-1 text-[var(--autosar-violet)]"
          >
            {n}
          </span>
        ))}
      </div>
      <div className="my-3 h-px bg-[var(--autosar-signal)]" />
      <p className="mb-2 font-mono text-[10px] uppercase text-[var(--autosar-signal)]">
        RTE Boundary
      </p>
      <div className="my-3 h-px bg-[var(--autosar-border)]" />
      <p className="mb-3 font-mono text-[10px] uppercase text-[var(--autosar-muted)]">
        Below RTE — Layered Style
      </p>
      <div className="flex flex-wrap gap-2 font-mono text-[10px] text-[var(--autosar-muted)]">
        {["Services", "ECU Abstraction", "MCAL", "Hardware"].map((n) => (
          <span key={n} className="rounded border border-[var(--autosar-border)] px-2 py-1">
            {n}
          </span>
        ))}
      </div>
    </button>
  );
}
