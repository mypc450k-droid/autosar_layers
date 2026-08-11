"use client";

import type { LampValue, RunnableExecutionState, StudioSignalLocation } from "@/lib/autosar/types";
import { SWC1_DEFINITION } from "@/lib/autosar/swc1-studio-data";
import { Swc1ComponentVisual } from "./Swc1ComponentVisual";
import { Swc1RunnableCard } from "./Swc1RunnableCard";
import { Swc1LogicDiagram } from "./Swc1LogicDiagram";
import { Swc1StateMachine } from "./Swc1StateMachine";
import { RtePlaygroundPanel } from "./RtePlaygroundPanel";
import { ArchitectureShiftVisual } from "./ArchitectureShiftVisual";

interface Swc1StudioProps {
  lampRequest: LampValue;
  lampCommand: LampValue;
  executionState: RunnableExecutionState;
  signalLocation: StudioSignalLocation;
  isExecuting: boolean;
  revealRte: boolean;
  showArchitectureShift: boolean;
  onClose: () => void;
  onTriggerEvent: () => void;
  onExecuteRunnable: () => void;
  onToggleRevealRte: () => void;
  onToggleArchitectureShift: () => void;
}

export function Swc1Studio({
  lampRequest,
  lampCommand,
  executionState,
  signalLocation,
  isExecuting,
  revealRte,
  showArchitectureShift,
  onClose,
  onTriggerEvent,
  onExecuteRunnable,
  onToggleRevealRte,
  onToggleArchitectureShift,
}: Swc1StudioProps) {
  const swc = SWC1_DEFINITION;

  return (
    <div className="panel-enter space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--autosar-border-dim)] pb-4">
        <div>
          <button
            type="button"
            onClick={onClose}
            className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-accent)] hover:text-[var(--autosar-signal)]"
          >
            ← BACK TO ARCHITECTURE
          </button>
          <h2 className="font-mono text-lg font-semibold tracking-wide text-[var(--autosar-text)]">
            SWC1 STUDIO
          </h2>
          <p className="font-mono text-[11px] text-[var(--autosar-muted)]">
            {swc.type}
          </p>
          <span className="mt-2 inline-block rounded border border-[var(--autosar-signal)]/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[var(--autosar-signal)]">
            {swc.layer}
          </span>
        </div>
        <p className="max-w-xs font-mono text-[9px] text-[var(--autosar-warning)]">
          Educational simulation — not a normative AUTOSAR specification
        </p>
      </div>

      <Swc1ComponentVisual
        lampRequest={lampRequest}
        lampCommand={lampCommand}
        signalLocation={signalLocation}
        executionState={executionState}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Swc1RunnableCard
          lampRequest={lampRequest}
          executionState={executionState}
          isExecuting={isExecuting}
          onExecute={onExecuteRunnable}
        />

        <div className="autosar-panel rounded-lg p-4">
          <h4 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
            Runnable Trigger
          </h4>
          <pre className="mb-3 font-mono text-[10px] text-[var(--autosar-muted)]">
            DriverRequest changed{"\n"}        ↓{"\n"}SWC1_Main{"\n"}        ↓{"\n"}Runnable execution
          </pre>
          <p className="mb-3 font-mono text-[9px] text-[var(--autosar-warning)]">
            Conceptual simulation
          </p>
          <button
            type="button"
            onClick={onTriggerEvent}
            disabled={isExecuting}
            className="neon-btn-run w-full rounded-md px-4 py-2 font-mono text-xs font-semibold disabled:opacity-40"
          >
            TRIGGER EVENT
          </button>
        </div>
      </div>

      <Swc1LogicDiagram lampRequest={lampRequest} />

      <div className="grid gap-4 md:grid-cols-2">
        <Swc1StateMachine executionState={executionState} />
        <div className="autosar-panel rounded-lg p-4">
          <h4 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-violet)]">
            Why use a software component?
          </h4>
          <p className="text-xs leading-relaxed text-[var(--autosar-muted)]">
            {swc.whyUseComponent}
          </p>
          <h4 className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-violet)]">
            Why not direct hardware access?
          </h4>
          <p className="text-xs leading-relaxed text-[var(--autosar-muted)]">
            {swc.whyNotDirectHardware}
          </p>
        </div>
      </div>

      <RtePlaygroundPanel
        lampCommand={lampCommand}
        revealRte={revealRte}
        onToggleReveal={onToggleRevealRte}
        isActive={signalLocation === "rte"}
      />

      <ArchitectureShiftVisual
        show={showArchitectureShift}
        onToggle={onToggleArchitectureShift}
      />
    </div>
  );
}
