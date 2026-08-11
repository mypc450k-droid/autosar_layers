import type { ReactNode } from "react";
import {
  APPLICATION_LAYER,
  COMPLEX_DRIVER,
  ACTUATOR_SWC,
  SENSOR_SWC,
  INTERFACE_TYPES,
  LAMP_CONTROL_INTERFACE,
  LEARNING_TOPICS,
  SWC1_MODEL,
} from "@/lib/autosar/application-layer-data";
import type {
  ApplicationJourneyFocusId,
  ApplicationTopicId,
  ApplicationWorkspaceMode,
  LampValue,
  RunnableExecutionState,
  StepExecutionDetails,
} from "@/lib/autosar/types";
import {
  ApplicationLayerMap,
  BoundaryDiagram,
  PortDiagram,
  Swc1InternalDiagram,
} from "./ApplicationVisuals";
import { ApplicationSimulationLab } from "./ApplicationSimulationLab";
import type { ApplicationSimulationController } from "./ApplicationSimulationLab";

interface ApplicationLayerWorkspaceProps {
  workspaceMode: ApplicationWorkspaceMode;
  selectedTopic: ApplicationTopicId;
  lampRequest: LampValue;
  lampCommand: LampValue;
  journeyStepIndex: number;
  focusId: ApplicationJourneyFocusId | null;
  executionState: RunnableExecutionState;
  sensorActuatorView: "sensor" | "actuator";
  journeyComplete: boolean;
  currentJourneyDetails: StepExecutionDetails | null;
  onWorkspaceModeChange: (mode: ApplicationWorkspaceMode) => void;
  onSelectTopic: (topic: ApplicationTopicId) => void;
  onStartJourney: () => void;
  onSetSensorActuatorView: (view: "sensor" | "actuator") => void;
  onClose: () => void;
  applicationSim?: ApplicationSimulationController;
}

function EducationalBadge() {
  return (
    <span className="font-mono text-[9px] uppercase text-[var(--autosar-warning)]">
      Educational simulation
    </span>
  );
}

function TopicPanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="autosar-panel rounded-lg border border-[var(--autosar-border-dim)] p-4">
      <h3 className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--autosar-muted)]">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function ApplicationLayerWorkspace({
  workspaceMode,
  selectedTopic,
  lampRequest,
  lampCommand,
  journeyStepIndex,
  focusId,
  executionState,
  sensorActuatorView,
  journeyComplete,
  currentJourneyDetails,
  onWorkspaceModeChange,
  onSelectTopic,
  onStartJourney,
  onSetSensorActuatorView,
  onClose,
  applicationSim,
}: ApplicationLayerWorkspaceProps) {
  const swc = SWC1_MODEL;
  const runnable = swc.runnables[0];

  const renderOverview = () => (
    <div className="space-y-4">
      <TopicPanel title="What is the Application Layer?">
        <p className="text-sm text-[var(--autosar-text)]">{APPLICATION_LAYER.description}</p>
        <p className="mt-2 text-sm text-[var(--autosar-muted)]">
          {APPLICATION_LAYER.why}
        </p>
        <p className="mt-2 font-mono text-[10px] text-[var(--autosar-violet)]">
          Conceptual learning explanation — not a normative AUTOSAR requirement.
        </p>
        <div className="mt-3">
          <p className="font-mono text-[9px] uppercase text-[var(--autosar-muted)]">Why?</p>
          <p className="text-xs text-[var(--autosar-muted)]">{APPLICATION_LAYER.why}</p>
        </div>
      </TopicPanel>

      <ApplicationLayerMap
        journeyStepIndex={journeyStepIndex}
        focusId={focusId}
        onSelectSwc1={() => onSelectTopic("swc1")}
        onSelectSensor={() => onSelectTopic("sensor")}
        onSelectActuator={() => onSelectTopic("actuator")}
        onSelectComplexDriver={() => onSelectTopic("complex-driver")}
      />

      <BoundaryDiagram onSelectBoundary={() => onSelectTopic("boundary")} />

      <button
        type="button"
        onClick={() => onSelectTopic("simulation")}
        className="neon-btn-run w-full rounded-md px-4 py-3 font-mono text-sm font-semibold"
      >
        OPEN APPLICATION SIMULATION
      </button>
    </div>
  );

  const renderSwc1 = () => (
    <div className="space-y-4">
      <TopicPanel title="SWC1">
        <dl className="space-y-2 font-mono text-xs">
          <div>
            <dt className="text-[var(--autosar-muted)]">Type</dt>
            <dd>{swc.type}</dd>
          </div>
          <div>
            <dt className="text-[var(--autosar-muted)]">Purpose</dt>
            <dd>{swc.purpose}</dd>
          </div>
          <div>
            <dt className="text-[var(--autosar-muted)]">Input</dt>
            <dd className="text-[var(--autosar-accent)]">LampRequest</dd>
          </div>
          <div>
            <dt className="text-[var(--autosar-muted)]">Output</dt>
            <dd className="text-[var(--autosar-signal)]">LampCommand</dd>
          </div>
        </dl>
        <div className="mt-4 font-mono text-xs text-center text-[var(--autosar-muted)]">
          Driver → LampRequest → SWC1 → LampCommand
        </div>
        <EducationalBadge />
      </TopicPanel>

      <Swc1InternalDiagram
        lampRequest={lampRequest}
        lampCommand={lampCommand}
        focusId={focusId}
        journeyStepIndex={journeyStepIndex}
        onSelectRunnable={() => onSelectTopic("runnable")}
        onSelectLampRequest={() => onSelectTopic("signals")}
        onSelectLampCommand={() => onSelectTopic("signals")}
        onSelectRPort={() => onSelectTopic("ports")}
        onSelectPPort={() => onSelectTopic("ports")}
      />
    </div>
  );

  const renderRunnable = () => (
    <TopicPanel title="Runnable Explorer">
      <h4 className="font-mono text-lg font-semibold">{runnable.name}</h4>
      <dl className="mt-3 space-y-2 font-mono text-xs">
        <div>
          <dt className="text-[var(--autosar-muted)]">Status</dt>
          <dd className="text-[var(--autosar-signal)]">{executionState.toUpperCase()}</dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-muted)]">Input</dt>
          <dd>{runnable.inputs.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-muted)]">Processing</dt>
          <dd>{runnable.processing}</dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-muted)]">Output</dt>
          <dd>{runnable.outputs.join(", ")}</dd>
        </div>
        <div>
          <dt className="text-[var(--autosar-muted)]">Trigger</dt>
          <dd>{runnable.trigger}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-[var(--autosar-muted)]">
        Use STEP in the context panel to step through runnable execution stages when the
        application journey is active.
      </p>
      <EducationalBadge />
    </TopicPanel>
  );

  const renderSignals = () => (
    <div className="grid gap-4 sm:grid-cols-2">
      {swc.signals.map((sig) => (
        <TopicPanel key={sig.id} title={sig.name}>
          <dl className="space-y-1 font-mono text-xs">
            <div>
              <dt className="text-[var(--autosar-muted)]">Type</dt>
              <dd>{sig.type}</dd>
            </div>
            <div>
              <dt className="text-[var(--autosar-muted)]">Source</dt>
              <dd>{sig.origin}</dd>
            </div>
            <div>
              <dt className="text-[var(--autosar-muted)]">Destination</dt>
              <dd>{sig.destination}</dd>
            </div>
            <div>
              <dt className="text-[var(--autosar-muted)]">Value</dt>
              <dd className="text-[var(--autosar-signal)]">
                {sig.id === "lamp_request" ? lampRequest : lampCommand}
              </dd>
            </div>
          </dl>
          <EducationalBadge />
        </TopicPanel>
      ))}
    </div>
  );

  const renderPorts = () => (
    <div className="space-y-4">
      <PortDiagram
        onSelectRPort={() => onSelectTopic("ports")}
        onSelectPPort={() => onSelectTopic("ports")}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {swc.ports.map((port) => (
          <div
            key={port.id}
            className="rounded border border-[var(--autosar-border)] p-3 font-mono text-xs"
          >
            <div className="text-[var(--autosar-signal)]">{port.direction}</div>
            <div className="font-semibold">{port.name}</div>
            <div className="text-[10px] text-[var(--autosar-muted)]">{port.portKind}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInterfaces = () => (
    <div className="space-y-4">
      <TopicPanel title="LampControlInterface">
        <p className="font-mono text-sm text-[var(--autosar-violet)]">
          {LAMP_CONTROL_INTERFACE.name}
        </p>
        <p className="mt-2 text-xs text-[var(--autosar-muted)]">
          {LAMP_CONTROL_INTERFACE.explanation}
        </p>
        <p className="mt-2 font-mono text-[9px] text-[var(--autosar-warning)]">
          Fictional learning example
        </p>
        <p className="mt-2 text-xs">
          Data: {LAMP_CONTROL_INTERFACE.dataElements.join(", ")}
        </p>
      </TopicPanel>
      {INTERFACE_TYPES.map((iface) => (
        <details
          key={iface.id}
          className="rounded border border-[var(--autosar-border-dim)] p-3"
        >
          <summary className="cursor-pointer font-mono text-xs text-[var(--autosar-signal)]">
            {iface.name}
          </summary>
          <dl className="mt-2 space-y-1 font-mono text-[10px] text-[var(--autosar-muted)]">
            <div>
              <dt className="uppercase">What is it?</dt>
              <dd>{iface.whatIsIt}</dd>
            </div>
            <div>
              <dt className="uppercase">Where used?</dt>
              <dd>{iface.whereUsed}</dd>
            </div>
            {iface.simpleExample && (
              <div>
                <dt className="uppercase">Example</dt>
                <dd>{iface.simpleExample}</dd>
              </div>
            )}
          </dl>
        </details>
      ))}
    </div>
  );

  const renderSensorActuator = (kind: "sensor" | "actuator") => {
    const model = kind === "sensor" ? SENSOR_SWC : ACTUATOR_SWC;
    return (
      <TopicPanel title={model.title}>
        <p className="text-xs text-[var(--autosar-muted)]">{model.description}</p>
        <p className="mt-2 font-mono text-[9px] text-[var(--autosar-warning)]">
          Educational example — {model.name}
        </p>
        <div className="mt-4 font-mono text-xs">
          {model.flow.map((step, i) => (
            <div key={step} className="flex flex-col items-center">
              <span>{step}</span>
              {i < model.flow.length - 1 && (
                <span className="text-[var(--autosar-muted)]">↓</span>
              )}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-[var(--autosar-muted)]">{model.abstractionWhy}</p>
        <p className="mt-1 text-[10px] text-[var(--autosar-muted)]">{model.sourceNote}</p>
      </TopicPanel>
    );
  };

  const renderComplexDriver = () => (
    <TopicPanel title="Complex Driver">
      <p className="text-xs text-[var(--autosar-muted)]">{COMPLEX_DRIVER.description}</p>
      <p className="mt-2 text-xs">{COMPLEX_DRIVER.spansNote}</p>
      <ul className="mt-3 list-inside list-disc font-mono text-xs text-[var(--autosar-warning)]">
        {COMPLEX_DRIVER.sourceExamples.map((ex) => (
          <li key={ex}>{ex}</li>
        ))}
      </ul>
      <div className="mt-4 font-mono text-xs text-center">
        {COMPLEX_DRIVER.connections.map((c, i) => (
          <div key={c}>
            {c}
            {i < COMPLEX_DRIVER.connections.length - 1 && (
              <span className="text-[var(--autosar-muted)]"> ↓ </span>
            )}
          </div>
        ))}
      </div>
      <EducationalBadge />
    </TopicPanel>
  );

  const renderComparison = () => (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => onSetSensorActuatorView("sensor")}
          className={[
            "flex-1 rounded border px-3 py-2 font-mono text-[10px] uppercase",
            sensorActuatorView === "sensor"
              ? "border-[var(--autosar-violet)] text-[var(--autosar-violet)]"
              : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
          ].join(" ")}
        >
          Sensor
        </button>
        <button
          type="button"
          onClick={() => onSetSensorActuatorView("actuator")}
          className={[
            "flex-1 rounded border px-3 py-2 font-mono text-[10px] uppercase",
            sensorActuatorView === "actuator"
              ? "border-[var(--autosar-violet)] text-[var(--autosar-violet)]"
              : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
          ].join(" ")}
        >
          Actuator
        </button>
      </div>
      {sensorActuatorView === "sensor" ? (
        <pre className="rounded bg-[var(--autosar-panel-elevated)] p-3 font-mono text-[10px] text-[var(--autosar-muted)]">
          WORLD → Sensor → Sensor SW-C → Application
        </pre>
      ) : (
        <pre className="rounded bg-[var(--autosar-panel-elevated)] p-3 font-mono text-[10px] text-[var(--autosar-muted)]">
          Application → Actuator SW-C → Actuator → WORLD
        </pre>
      )}
      <p className="text-xs text-[var(--autosar-muted)]">
        Simplified learning explanation — sensor brings information in; actuator sends
        decisions out.
      </p>
    </div>
  );

  const renderSwcVsCdd = () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <TopicPanel title="Normal SW-C">
        <pre className="font-mono text-[10px] text-[var(--autosar-muted)]">
          Application functionality ↓ RTE ↓ AUTOSAR layered software
        </pre>
      </TopicPanel>
      <TopicPanel title="Complex Driver">
        <pre className="font-mono text-[10px] text-[var(--autosar-warning)]">
          Special-purpose functionality ↓ may interact directly with hardware
        </pre>
      </TopicPanel>
    </div>
  );

  const renderWhyAutosar = () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <TopicPanel title="Without abstraction">
        <pre className="font-mono text-[10px] text-[var(--autosar-muted)]">
          Application ↓ specific hardware ↓ MCU pin ↓ ECU
        </pre>
        <p className="mt-2 text-xs">Application logic becomes tightly tied to hardware.</p>
      </TopicPanel>
      <TopicPanel title="With AUTOSAR architecture">
        <pre className="font-mono text-[10px] text-[var(--autosar-success)]">
          Application SW-C ↓ RTE ↓ BSW ↓ Hardware
        </pre>
        <p className="mt-2 text-xs">
          Higher software can be separated from hardware-specific implementation.
        </p>
      </TopicPanel>
    </div>
  );

  const renderCommunication = () => (
    <TopicPanel title="Component communication">
      <pre className="font-mono text-[10px] text-[var(--autosar-muted)]">
        SWC1 ↓ AUTOSAR Interface ↓ RTE ↓ Another SWC / Service
      </pre>
      <p className="mt-3 font-mono text-[10px] text-[var(--autosar-muted)]">
        Inter-ECU (conceptual): SWC1 ↓ RTE ↓ communication stack ↓ network ↓ ECU2
      </p>
      <p className="mt-2 text-[10px] text-[var(--autosar-muted)]">
        Communication stack not implemented in this learning module.
      </p>
    </TopicPanel>
  );

  const renderJourney = () => (
    <div className="space-y-4">
      {currentJourneyDetails && (
        <TopicPanel title="Current execution">
          <p className="font-mono text-sm">
            STEP {currentJourneyDetails.stepNumber} / {currentJourneyDetails.totalSteps}
          </p>
          <p className="mt-2 font-semibold">{currentJourneyDetails.title}</p>
          <p className="mt-2 text-xs text-[var(--autosar-muted)]">
            {currentJourneyDetails.explanation}
          </p>
          {journeyComplete && (
            <p className="mt-2 text-[var(--autosar-success)]">Journey complete at RTE boundary.</p>
          )}
        </TopicPanel>
      )}
      <Swc1InternalDiagram
        lampRequest={lampRequest}
        lampCommand={lampCommand}
        focusId={focusId}
        journeyStepIndex={journeyStepIndex}
        onSelectRunnable={() => onSelectTopic("runnable")}
        onSelectLampRequest={() => onSelectTopic("signals")}
        onSelectLampCommand={() => onSelectTopic("signals")}
        onSelectRPort={() => onSelectTopic("ports")}
        onSelectPPort={() => onSelectTopic("ports")}
      />
      <button
        type="button"
        onClick={onStartJourney}
        disabled={lampRequest !== "ON"}
        className="w-full rounded border border-[var(--autosar-success)] px-4 py-2 font-mono text-xs text-[var(--autosar-success)] disabled:opacity-40"
      >
        {journeyStepIndex < 0 ? "START APPLICATION JOURNEY" : "RESTART JOURNEY"}
      </button>
    </div>
  );

  const renderTopic = () => {
    switch (selectedTopic) {
      case "overview":
        return renderOverview();
      case "swc1":
        return renderSwc1();
      case "runnable":
        return renderRunnable();
      case "signals":
        return renderSignals();
      case "ports":
        return renderPorts();
      case "interfaces":
        return renderInterfaces();
      case "events":
        return (
          <TopicPanel title="Events / Trigger">
            <ul className="font-mono text-xs">
              {swc.events.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-[var(--autosar-muted)]">
              In our example, the runnable is triggered when the driver request changes.
            </p>
          </TopicPanel>
        );
      case "sensor":
        return renderSensorActuator("sensor");
      case "actuator":
        return renderSensorActuator("actuator");
      case "complex-driver":
        return renderComplexDriver();
      case "boundary":
      case "rte-boundary":
        return (
          <div className="space-y-4">
            <BoundaryDiagram onSelectBoundary={() => onSelectTopic("boundary")} />
            <TopicPanel title="Application ↔ RTE">
              <p className="text-xs">{APPLICATION_LAYER.softwareComponentStyle}</p>
              <p className="mt-2 text-xs">{APPLICATION_LAYER.layeredStyleBelow}</p>
            </TopicPanel>
          </div>
        );
      case "communication":
        return renderCommunication();
      case "why-autosar":
        return renderWhyAutosar();
      case "sensor-vs-actuator":
        return renderComparison();
      case "swc-vs-cdd":
        return renderSwcVsCdd();
      case "journey":
        return renderJourney();
      case "simulation":
        return applicationSim ? (
          <ApplicationSimulationLab sim={applicationSim} />
        ) : (
          <p className="text-sm text-[var(--autosar-muted)]">Simulation loading…</p>
        );
      default:
        return renderOverview();
    }
  };

  const renderExplore = () => (
    <div className="grid gap-4 lg:grid-cols-[200px_1fr]">
      <nav className="space-y-1">
        <p className="mb-2 font-mono text-[9px] uppercase text-[var(--autosar-muted)]">
          Learning map
        </p>
        {LEARNING_TOPICS.map((topic) => {
          const isCurrent = selectedTopic === topic.topicId;
          const completed =
            journeyStepIndex >= 0 &&
            topic.topicId === "journey" &&
            journeyComplete;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.topicId)}
              className={[
                "w-full rounded px-2 py-1.5 text-left font-mono text-[10px]",
                isCurrent
                  ? "bg-[rgba(0,255,136,0.1)] text-[var(--autosar-success)]"
                  : "text-[var(--autosar-muted)] hover:text-[var(--autosar-text)]",
              ].join(" ")}
            >
              {String(topic.order).padStart(2, "0")} {topic.title}
              {completed && " ✓"}
              {isCurrent && " 🟢"}
            </button>
          );
        })}
      </nav>
      <div>{renderTopic()}</div>
    </div>
  );

  return (
    <div className="flex h-full flex-col">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-mono text-lg font-semibold tracking-tight text-[var(--autosar-text)]">
            {APPLICATION_LAYER.title}
          </h2>
          <p className="font-mono text-[11px] text-[var(--autosar-muted)]">
            {APPLICATION_LAYER.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onWorkspaceModeChange("overview")}
            className={[
              "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest",
              workspaceMode === "overview"
                ? "border-[var(--autosar-signal)] text-[var(--autosar-signal)]"
                : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
            ].join(" ")}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => onWorkspaceModeChange("explore")}
            className={[
              "rounded border px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest",
              workspaceMode === "explore"
                ? "border-[var(--autosar-signal)] text-[var(--autosar-signal)]"
                : "border-[var(--autosar-border)] text-[var(--autosar-muted)]",
            ].join(" ")}
          >
            Explore
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[var(--autosar-border)] px-3 py-1.5 font-mono text-[10px] text-[var(--autosar-muted)] hover:text-[var(--autosar-text)]"
          >
            ← Architecture
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {workspaceMode === "overview" ? renderOverview() : renderExplore()}
      </div>
    </div>
  );
}
