"use client";

import { RTE_SIMULATION_STEPS } from "@/lib/autosar/rte-simulation-data";
import {
  getRteConnectorPhase,
  getRteNodePhase,
} from "@/lib/autosar/rte-simulation";
import type { RteSimulationNodeId, RteSimulationStep } from "@/lib/autosar/types";

export type RteSimulationController = ReturnType<
  typeof import("@/hooks/useRteSimulation").useRteSimulation
>;

interface FlowNodeProps {
  label: string;
  sublabel?: string;
  phase: "none" | "pending" | "current" | "completed";
  accent?: "purple" | "cyan" | "green" | "warning";
  children?: React.ReactNode;
}

function FlowNode({ label, sublabel, phase, accent = "cyan", children }: FlowNodeProps) {
  const border =
    accent === "purple"
      ? "border-[var(--autosar-violet)]"
      : accent === "green"
        ? "border-[var(--autosar-success)]"
        : accent === "warning"
          ? "border-[var(--autosar-warning)]"
          : "border-[var(--autosar-signal)]";

  return (
    <div
      className={[
        "autosar-layer-block relative w-full rounded-lg px-3 py-2 text-center font-mono text-xs transition-all",
        border,
        phase === "current" ? "autosar-layer-exec-current" : "",
        phase === "completed" ? "autosar-layer-completed" : "",
        phase === "pending" ? "autosar-layer-pending opacity-50" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="font-semibold text-[var(--autosar-text)]">{label}</div>
      {sublabel && (
        <div className="text-[10px] text-[var(--autosar-muted)]">{sublabel}</div>
      )}
      {phase === "current" && (
        <span className="mt-1 block text-[9px] text-[var(--autosar-success)]">● CURRENT</span>
      )}
      {phase === "completed" && (
        <span className="mt-1 block text-[9px] text-[var(--autosar-success)]">✓</span>
      )}
      {children}
    </div>
  );
}

function FlowConnector({
  index,
  stepIndex,
  showPacket,
  packetLabel,
}: {
  index: number;
  stepIndex: number;
  showPacket?: boolean;
  packetLabel?: string;
}) {
  const phase = getRteConnectorPhase(index, stepIndex);
  return (
    <div className="relative flex flex-col items-center py-1">
      <div
        className={[
          "signal-connector-line",
          phase === "active" ? "active" : "",
          phase === "completed" ? "completed" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {showPacket && phase === "active" && (
          <div className="app-sim-packet signal-connector-dot font-mono text-[8px]">
            {packetLabel}
          </div>
        )}
      </div>
      <span className="font-mono text-[9px] text-[var(--autosar-muted)]">▼</span>
    </div>
  );
}

function ExplanationPanel({
  step,
  beginnerMode,
}: {
  step: RteSimulationStep | null;
  beginnerMode: boolean;
}) {
  if (!step) {
    return (
      <div className="autosar-panel rounded-lg p-4">
        <h3 className="font-mono text-[10px] uppercase text-[var(--autosar-muted)]">
          What is happening?
        </h3>
        <p className="mt-2 text-xs text-[var(--autosar-muted)]">
          Arm the simulation (LampCommand = ON from SWC1), then use AUTO PLAY or STEP.
        </p>
      </div>
    );
  }

  return (
    <div className="autosar-panel autosar-panel-glow rounded-lg border-[var(--autosar-signal)]/20 p-4">
      <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
        STEP {step.stepNumber} / {RTE_SIMULATION_STEPS.length - 1}
      </p>
      <h3 className="mt-1 font-mono text-sm font-semibold text-[var(--autosar-signal)]">
        {step.title}
      </h3>
      <section className="mt-3">
        <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">What</p>
        <p className="text-xs text-[var(--autosar-text)]">{step.explanation}</p>
      </section>
      {beginnerMode && (
        <section className="mt-2">
          <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">Why</p>
          <p className="text-xs text-[var(--autosar-muted)]">{step.why}</p>
        </section>
      )}
      {!beginnerMode && (
        <>
          <section className="mt-2">
            <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              What happened
            </p>
            <p className="text-xs text-[var(--autosar-muted)]">{step.whatHappened}</p>
          </section>
          <section className="mt-2">
            <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              Why it matters
            </p>
            <p className="text-xs text-[var(--autosar-muted)]">{step.whyItMatters}</p>
          </section>
        </>
      )}
      <dl className="mt-3 space-y-1 font-mono text-xs">
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Signal</dt>
          <dd>{step.signal}</dd>
        </div>
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Value</dt>
          <dd className="text-[var(--autosar-signal)]">{step.value}</dd>
        </div>
      </dl>
      <p className="mt-3 font-mono text-[9px] text-[var(--autosar-warning)]">
        Educational simulation — simplified learning model
      </p>
    </div>
  );
}

export function RteSimulationLab({
  sim,
  beginnerMode,
}: {
  sim: RteSimulationController;
  beginnerMode: boolean;
}) {
  const stepIndex = sim.stepIndex;
  const current = sim.currentStep;

  const nodePhase = (id: RteSimulationNodeId) => getRteNodePhase(id, stepIndex);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[var(--autosar-violet)]/40 bg-[rgba(139,92,246,0.06)] p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-mono text-sm font-semibold uppercase tracking-widest text-[var(--autosar-violet)]">
              RTE Simulation Lab
            </h3>
            <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
              SWC1 LampCommand = ON travels through the Runtime Environment.
            </p>
            <p className="mt-1 font-mono text-[9px] text-[var(--autosar-signal)]">
              CURRENT SIMULATION: RTE LAYER
            </p>
          </div>
          <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
            Progress: {stepIndex < 0 ? 0 : stepIndex} / {sim.totalSteps - 1}
          </p>
        </div>
        <p className="mt-2 font-mono text-[9px] text-[var(--autosar-muted)]">
          SWC1 → Path → Route → Receiver → BSW Boundary (no BSW execution)
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(200px,240px)_1fr_minmax(220px,280px)]">
        <div className="space-y-3">
          <div className="autosar-panel rounded-lg p-4 text-center">
            <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              Application Handoff
            </p>
            <p className="font-mono text-xs text-[var(--autosar-muted)]">LampCommand from SWC1</p>
            <button
              type="button"
              onClick={sim.armFromApplication}
              disabled={sim.isPlaying}
              className={[
                "mt-3 w-full rounded-lg border-2 px-4 py-6 font-mono text-lg font-bold transition-all",
                sim.lampCommand === "ON"
                  ? "border-[var(--autosar-signal)] bg-[rgba(0,212,255,0.08)] text-[var(--autosar-signal)]"
                  : "border-[var(--autosar-border)] text-[var(--autosar-muted)] hover:border-[var(--autosar-violet)]",
              ].join(" ")}
            >
              {sim.lampCommand}
            </button>
            <p className="mt-2 font-mono text-[9px] text-[var(--autosar-muted)]">
              ARM RTE SIMULATION
            </p>
            {sim.readyToStart && stepIndex < 0 && (
              <p className="mt-2 text-[10px] text-[var(--autosar-violet)]">
                SWC1 output ready at RTE entry
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={sim.isPlaying ? sim.pause : sim.startAutoPlay}
              disabled={sim.isComplete && !sim.isPaused}
              className="neon-btn-run rounded-md px-3 py-2 font-mono text-xs font-semibold"
            >
              {sim.isPlaying ? "PAUSE" : sim.isPaused ? "RESUME" : "AUTO PLAY"}
            </button>
            <button
              type="button"
              onClick={sim.step}
              disabled={!sim.canStep && !sim.readyToStart}
              className="rounded-md border border-[var(--autosar-signal)] px-3 py-2 font-mono text-xs text-[var(--autosar-signal)] disabled:opacity-40"
            >
              STEP
            </button>
            <button
              type="button"
              onClick={sim.reset}
              className="rounded-md border border-[var(--autosar-border)] px-3 py-2 font-mono text-xs text-[var(--autosar-muted)]"
            >
              RESET
            </button>
          </div>

          <div className="autosar-panel rounded-lg p-3">
            <p className="mb-1 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              RTE State
            </p>
            <p className="font-mono text-xs text-[var(--autosar-signal)]">{sim.rteState}</p>
          </div>

          {sim.isComplete && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] text-[var(--autosar-success)]">
                RTE FLOW COMPLETE
              </p>
              <button
                type="button"
                onClick={sim.replay}
                className="w-full rounded border border-[var(--autosar-success)] px-3 py-2 font-mono text-[10px] text-[var(--autosar-success)]"
              >
                REPLAY
              </button>
            </div>
          )}
        </div>

        <div className="autosar-panel rounded-lg p-4 min-h-[480px]">
          <div className="mx-auto max-w-sm space-y-0">
            <FlowNode
              label="SWC1"
              sublabel="Application output"
              phase={stepIndex >= 1 ? "completed" : stepIndex < 0 ? "pending" : "current"}
              accent="purple"
            />
            <FlowConnector index={0} stepIndex={stepIndex} />

            <FlowNode
              label="RTE ENTRY"
              sublabel={sim.lampCommand}
              phase={nodePhase("swc1Entry")}
              accent="cyan"
            />
            <FlowConnector
              index={1}
              stepIndex={stepIndex}
              showPacket={current?.id === "swc1-output-arrives"}
              packetLabel="LampCommand"
            />

            <FlowNode
              label="PATH LOOKUP"
              phase={nodePhase("pathIdentified")}
              accent="cyan"
            />
            <FlowConnector index={2} stepIndex={stepIndex} />

            <FlowNode
              label="DESTINATION"
              sublabel="CabinLampReceiver"
              phase={nodePhase("destination")}
              accent="cyan"
            />
            <FlowConnector index={3} stepIndex={stepIndex} />

            <FlowNode label="TRANSFER BUFFER" phase={nodePhase("transferPrepared")} accent="cyan" />
            <FlowConnector
              index={4}
              stepIndex={stepIndex}
              showPacket={current?.nodeId === "transferPrepared"}
              packetLabel="LampCommand"
            />

            <FlowNode label="RTE ROUTER" phase={nodePhase("routed")} accent="cyan" />
            <FlowConnector index={5} stepIndex={stepIndex} />

            <FlowNode
              label="LOCAL PATH"
              sublabel="Intra-ECU"
              phase={nodePhase("localPath")}
              accent="cyan"
            />
            <FlowConnector
              index={6}
              stepIndex={stepIndex}
              showPacket={current?.nodeId === "localPath"}
              packetLabel="LampCommand"
            />

            <FlowNode
              label="CabinLampReceiver"
              sublabel="Delivered"
              phase={nodePhase("receiver")}
              accent="purple"
            />
            <FlowConnector index={7} stepIndex={stepIndex} />

            <FlowNode
              label="RTE COMPLETE"
              phase={nodePhase("complete")}
              accent="green"
            />
            <FlowConnector index={8} stepIndex={stepIndex} />

            <FlowNode
              label="BSW BOUNDARY"
              sublabel={sim.isComplete ? "STOP — no BSW" : "End of RTE sim"}
              phase={nodePhase("bswBoundary")}
              accent="warning"
            />

            {sim.isComplete && (
              <div className="mt-4 rounded-lg border-2 border-[var(--autosar-warning)] bg-[rgba(255,180,0,0.06)] p-4 text-center font-mono text-xs">
                <p className="text-[var(--autosar-warning)] font-semibold">RTE SIMULATION COMPLETE</p>
                <p className="mt-2">LampCommand = ON at BSW boundary</p>
                <p className="mt-1 text-[var(--autosar-muted)]">
                  COM / PduR / CAN not executed — educational model
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <ExplanationPanel step={current} beginnerMode={beginnerMode} />
          <div className="autosar-panel rounded-lg p-3">
            <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              Timeline
            </p>
            <ul className="space-y-1 font-mono text-[10px]">
              {RTE_SIMULATION_STEPS.map((s, index) => {
                const isCurrent = stepIndex === index;
                const isPast = stepIndex > index;
                return (
                  <li
                    key={s.id}
                    className={[
                      isCurrent
                        ? "text-[var(--autosar-signal)]"
                        : isPast
                          ? "text-[var(--autosar-success)]"
                          : "text-[var(--autosar-muted)]",
                    ].join(" ")}
                  >
                    {isPast ? "✓" : isCurrent ? "●" : "○"} {s.title}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
