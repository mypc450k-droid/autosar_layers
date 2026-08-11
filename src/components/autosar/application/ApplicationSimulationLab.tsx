"use client";

import { APPLICATION_SIMULATION_STEPS } from "@/lib/autosar/application-simulation-data";
import {
  getConnectorPhase,
  getNodePhase,
  getSwc1Phase,
} from "@/lib/autosar/application-simulation";
import type {
  ApplicationSimulationNodeId,
  ApplicationSimulationStep,
} from "@/lib/autosar/types";
import { LAMP_CONTROL_INTERFACE } from "@/lib/autosar/application-layer-data";

export type ApplicationSimulationController = ReturnType<
  typeof import("@/hooks/useApplicationSimulation").useApplicationSimulation
>;

interface FlowNodeProps {
  label: string;
  sublabel?: string;
  phase: "none" | "pending" | "current" | "completed";
  accent?: "purple" | "cyan" | "green";
  onClick?: () => void;
  children?: React.ReactNode;
}

function FlowNode({
  label,
  sublabel,
  phase,
  accent = "purple",
  onClick,
  children,
}: FlowNodeProps) {
  const border =
    accent === "cyan"
      ? "border-[var(--autosar-signal)]"
      : accent === "green"
        ? "border-[var(--autosar-success)]"
        : "border-[var(--autosar-violet)]";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={[
        "autosar-layer-block relative w-full rounded-lg px-3 py-2 text-center font-mono text-xs transition-all",
        border,
        phase === "current" ? "autosar-layer-exec-current" : "",
        phase === "completed" ? "autosar-layer-completed" : "",
        phase === "pending" ? "autosar-layer-pending opacity-50" : "",
        onClick ? "cursor-pointer" : "cursor-default",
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
    </button>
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
  const phase = getConnectorPhase(index, stepIndex);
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

function LogicPanel({ active }: { active: boolean }) {
  return (
    <div
      className={[
        "rounded-lg border p-3 font-mono text-[10px]",
        active
          ? "autosar-layer-exec-current border-[var(--autosar-success)]"
          : "border-[var(--autosar-border-dim)] opacity-50",
      ].join(" ")}
    >
      <p className="mb-2 text-[9px] uppercase text-[var(--autosar-warning)]">
        Educational SWC1 logic — not a normative AUTOSAR requirement
      </p>
      <div className="text-[var(--autosar-muted)]">LampRequest == ON ?</div>
      <div className={active ? "text-[var(--autosar-success)]" : ""}>YES ↓</div>
      <div className={active ? "text-[var(--autosar-success)]" : ""}>LampCommand = ON</div>
    </div>
  );
}

function Timeline({
  stepIndex,
  onSelectStep,
}: {
  stepIndex: number;
  onSelectStep: (index: number) => void;
}) {
  return (
    <div className="autosar-panel rounded-lg p-3">
      <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
        Event timeline
      </p>
      <ul className="space-y-1 font-mono text-[10px]">
        {APPLICATION_SIMULATION_STEPS.map((step, index) => {
          const isCurrent = stepIndex === index;
          const isPast = stepIndex > index;
          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelectStep(index)}
                className={[
                  "w-full text-left px-2 py-1 rounded",
                  isCurrent
                    ? "text-[var(--autosar-success)] bg-[rgba(0,255,136,0.08)]"
                    : isPast
                      ? "text-[var(--autosar-success)]"
                      : "text-[var(--autosar-muted)]",
                ].join(" ")}
              >
                {isPast ? "✓" : isCurrent ? "●" : "○"} {step.title}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ExplanationPanel({ step }: { step: ApplicationSimulationStep | null }) {
  if (!step) {
    return (
      <div className="autosar-panel rounded-lg p-4">
        <h3 className="font-mono text-[10px] uppercase text-[var(--autosar-muted)]">
          What is happening?
        </h3>
        <p className="mt-2 text-xs text-[var(--autosar-muted)]">
          Press the driver button, then use AUTO PLAY or STEP to begin the application
          simulation.
        </p>
      </div>
    );
  }

  return (
    <div className="autosar-panel autosar-panel-glow rounded-lg border-[var(--autosar-success)]/20 p-4">
      <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
        STEP {step.stepNumber} / {APPLICATION_SIMULATION_STEPS.length}
      </p>
      <h3 className="mt-1 font-mono text-sm font-semibold text-[var(--autosar-success)]">
        {step.title}
      </h3>
      <section className="mt-3">
        <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">What</p>
        <p className="text-xs text-[var(--autosar-text)]">{step.explanation}</p>
      </section>
      <section className="mt-2">
        <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">Why</p>
        <p className="text-xs text-[var(--autosar-muted)]">{step.why}</p>
      </section>
      <dl className="mt-3 space-y-1 font-mono text-xs">
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Signal</dt>
          <dd>{step.signal}</dd>
        </div>
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Value</dt>
          <dd className="text-[var(--autosar-signal)]">{step.value}</dd>
        </div>
        <div>
          <dt className="text-[9px] uppercase text-[var(--autosar-muted)]">Next</dt>
          <dd>
            {step.nextNodeId
              ? APPLICATION_SIMULATION_STEPS.find((s) => s.nodeId === step.nextNodeId)?.title ??
                step.nextNodeId
              : "—"}
          </dd>
        </div>
      </dl>
      <p className="mt-3 font-mono text-[9px] text-[var(--autosar-warning)]">
        Educational simulation
      </p>
    </div>
  );
}

export function ApplicationSimulationLab({ sim }: { sim: ApplicationSimulationController }) {
  const stepIndex = sim.stepIndex;
  const current = sim.currentStep;

  const nodePhase = (id: ApplicationSimulationNodeId) => getNodePhase(id, stepIndex);

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[var(--autosar-signal)]/40 bg-[rgba(0,212,255,0.04)] p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-mono text-sm font-semibold uppercase tracking-widest text-[var(--autosar-signal)]">
              Application Simulation
            </h3>
            <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
              Watch one driver action travel through the Application Layer.
            </p>
            <p className="mt-1 font-mono text-[9px] text-[var(--autosar-violet)]">
              CURRENT SIMULATION: APPLICATION LAYER
            </p>
          </div>
          <p className="font-mono text-[10px] text-[var(--autosar-muted)]">
            Progress: {stepIndex < 0 ? 0 : stepIndex + 1} / {sim.totalSteps}
          </p>
        </div>
        <p className="mt-2 font-mono text-[9px] text-[var(--autosar-muted)]">
          Driver → SWC1 → Runnable → Output → RTE Boundary
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(200px,240px)_1fr_minmax(220px,280px)]">
        {/* LEFT — Controls */}
        <div className="space-y-3">
          <div className="autosar-panel rounded-lg p-4 text-center">
            <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
              Driver Input
            </p>
            <p className="font-mono text-xs text-[var(--autosar-muted)]">CABIN LAMP</p>
            <button
              type="button"
              onClick={sim.pressDriver}
              disabled={sim.isPlaying}
              className={[
                "mt-3 w-full rounded-lg border-2 px-4 py-6 font-mono text-lg font-bold transition-all",
                sim.lampRequest === "ON"
                  ? "border-[var(--autosar-success)] bg-[rgba(0,255,136,0.1)] text-[var(--autosar-success)]"
                  : "border-[var(--autosar-border)] text-[var(--autosar-muted)] hover:border-[var(--autosar-accent)]",
              ].join(" ")}
            >
              {sim.lampRequest}
            </button>
            <p className="mt-2 font-mono text-[9px] text-[var(--autosar-muted)]">
              PRESS TO REQUEST
            </p>
            {sim.driverPressed && stepIndex < 0 && (
              <p className="mt-2 text-[10px] text-[var(--autosar-accent)]">
                Driver requests cabin lamp ON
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
              disabled={!sim.canStep && !sim.driverPressed}
              className="rounded-md border border-[var(--autosar-success)] px-3 py-2 font-mono text-xs text-[var(--autosar-success)] disabled:opacity-40"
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
              Application State
            </p>
            <p className="font-mono text-xs text-[var(--autosar-success)]">
              {sim.applicationState}
            </p>
          </div>

          {sim.isComplete && (
            <div className="space-y-2">
              <p className="font-mono text-[10px] text-[var(--autosar-success)]">
                APPLICATION FLOW COMPLETE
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

        {/* CENTER — Flow */}
        <div className="autosar-panel rounded-lg p-4 min-h-[480px]">
          <div className="mx-auto max-w-sm space-y-0">
            <FlowNode
              label="DRIVER"
              phase={nodePhase("driver")}
              accent="cyan"
            />
            <FlowConnector
              index={0}
              stepIndex={stepIndex}
              showPacket={current?.packetFrom === "driver"}
              packetLabel="ON"
            />

            <FlowNode
              label="LampRequest"
              sublabel={sim.lampRequest}
              phase={nodePhase("lampRequest")}
              accent="cyan"
            />
            <FlowConnector
              index={1}
              stepIndex={stepIndex}
              showPacket={current?.id === "lamp-request-travel"}
              packetLabel="LampRequest"
            />

            <FlowNode label="R-PORT" sublabel="RECEIVING" phase={nodePhase("rPort")} accent="cyan" />
            <FlowConnector index={3} stepIndex={stepIndex} showPacket={current?.nodeId === "rPort"} packetLabel="LampRequest" />

            <FlowNode
              label="SWC1"
              sublabel="Application SW-C"
              phase={getSwc1Phase(stepIndex)}
              accent="purple"
            />
            <FlowConnector index={4} stepIndex={stepIndex} />

            <FlowNode
              label="SWC1_Main"
              sublabel={sim.runnableProgress > 0 ? `RUNNING ${sim.runnableProgress}%` : "Runnable"}
              phase={nodePhase("swc1Main")}
              accent="purple"
            >
              {sim.runnableProgress > 0 && (
                <div className="mt-2 h-1.5 rounded-full bg-[var(--autosar-panel-elevated)]">
                  <div
                    className="h-full rounded-full bg-[var(--autosar-success)] transition-all"
                    style={{ width: `${sim.runnableProgress}%` }}
                  />
                </div>
              )}
            </FlowNode>
            <FlowConnector index={6} stepIndex={stepIndex} />

            <LogicPanel active={current?.nodeId === "appLogic"} />
            <FlowConnector index={7} stepIndex={stepIndex} />

            <FlowNode
              label="LampCommand"
              sublabel={sim.lampCommand}
              phase={nodePhase("lampCommand")}
              accent="cyan"
            />
            <FlowConnector
              index={8}
              stepIndex={stepIndex}
              showPacket={current?.signal === "LampCommand"}
              packetLabel="LampCommand"
            />

            <FlowNode label="P-PORT" sublabel="PROVIDING" phase={nodePhase("pPort")} accent="cyan" />
            <FlowConnector index={9} stepIndex={stepIndex} packetLabel="LampCommand" showPacket={current?.nodeId === "pPort"} />

            <FlowNode
              label="AUTOSAR Interface"
              sublabel={LAMP_CONTROL_INTERFACE.name}
              phase={nodePhase("interface")}
              accent="cyan"
            />
            <p className="text-center font-mono text-[8px] text-[var(--autosar-warning)]">
              Fictional learning example
            </p>
            <FlowConnector index={10} stepIndex={stepIndex} />

            <FlowNode
              label="RTE BOUNDARY"
              sublabel={sim.isComplete ? "COMPLETE" : "End of Application Layer"}
              phase={nodePhase("rteBoundary")}
              accent="green"
            />

            {sim.isComplete && (
              <div className="mt-4 rounded-lg border-2 border-[var(--autosar-success)] bg-[rgba(0,255,136,0.08)] p-4 text-center font-mono text-xs">
                <p className="text-[var(--autosar-success)] font-semibold">APPLICATION COMPLETE</p>
                <p className="mt-2">LampCommand = ON</p>
                <p className="mt-1 text-[var(--autosar-muted)]">
                  Signal reached the RTE boundary.
                </p>
                <p className="mt-2 text-[var(--autosar-signal)]">NEXT LAYER: RTE</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT — Explanation */}
        <div className="space-y-3">
          <ExplanationPanel step={current} />
          <Timeline
            stepIndex={stepIndex}
            onSelectStep={() => {
              /* read-only timeline for now */
            }}
          />
        </div>
      </div>
    </div>
  );
}
