import {
  APPLICATION_SIMULATION_STEPS,
  getApplicationSimulationStep,
  getTotalApplicationSimulationSteps,
} from "./application-simulation-data";
import type {
  ApplicationSimulationInspector,
  ApplicationSimulationNodeId,
  ApplicationSimulationState,
  ApplicationSimulationStep,
  LampValue,
  TraceEvent,
} from "./types";

const NODE_ORDER: ApplicationSimulationNodeId[] = [
  "driver",
  "lampRequest",
  "lampRequestTravel",
  "rPort",
  "swc1",
  "swc1Main",
  "appLogic",
  "lampCommand",
  "pPort",
  "interface",
  "rteBoundary",
];

function nodeFirstIndex(nodeId: ApplicationSimulationNodeId): number {
  return APPLICATION_SIMULATION_STEPS.findIndex((s) => s.nodeId === nodeId);
}

function nodeLastIndex(nodeId: ApplicationSimulationNodeId): number {
  let last = -1;
  APPLICATION_SIMULATION_STEPS.forEach((s, i) => {
    if (s.nodeId === nodeId) last = i;
  });
  return last;
}

export function getNodePhase(
  nodeId: ApplicationSimulationNodeId,
  currentStepIndex: number
): "none" | "pending" | "current" | "completed" {
  if (currentStepIndex < 0) return "none";

  const current = getApplicationSimulationStep(currentStepIndex);
  if (!current) return "none";

  if (nodeId === "swc1") {
    return getSwc1Phase(currentStepIndex);
  }

  const first = nodeFirstIndex(nodeId);
  const last = nodeLastIndex(nodeId);
  if (first < 0) return "none";

  if (currentStepIndex > last) return "completed";
  if (current.nodeId === nodeId) return "current";
  if (currentStepIndex < first) return "pending";
  if (currentStepIndex >= first && currentStepIndex <= last) {
    return current.nodeId === nodeId ? "current" : "completed";
  }
  return "pending";
}

export function getSwc1Phase(
  currentStepIndex: number
): "none" | "pending" | "current" | "completed" {
  if (currentStepIndex < 0) return "none";
  const rPortIdx = APPLICATION_SIMULATION_STEPS.findIndex((s) => s.id === "r-port-receive");
  const mainIdx = APPLICATION_SIMULATION_STEPS.findIndex((s) => s.id === "runnable-triggered");
  if (currentStepIndex >= mainIdx) return "completed";
  if (currentStepIndex >= rPortIdx) return "current";
  return "pending";
}

export function getConnectorPhase(
  stepIndex: number,
  currentStepIndex: number
): "none" | "active" | "completed" {
  if (currentStepIndex < 0) return "none";
  if (currentStepIndex > stepIndex) return "completed";
  if (currentStepIndex === stepIndex) return "active";
  return "none";
}

export function getApplicationInspector(
  stepIndex: number,
  lampRequest: LampValue,
  lampCommand: LampValue
): ApplicationSimulationInspector | null {
  if (stepIndex < 0) return null;
  const step = getApplicationSimulationStep(stepIndex);
  if (!step) return null;

  const locationMap: Record<ApplicationSimulationNodeId, string> = {
    driver: "Driver",
    lampRequest: "LampRequest",
    lampRequestTravel: "In transit",
    rPort: "R-Port",
    swc1: "SWC1",
    swc1Main: "SWC1_Main",
    appLogic: "SWC1_Main",
    lampCommand: "LampCommand",
    pPort: "P-Port",
    interface: "AUTOSAR Interface",
    rteBoundary: "RTE Boundary",
  };

  const origin =
    step.signal === "LampCommand" ? "SWC1_Main" : "Driver";

  const value =
    step.signal === "LampCommand"
      ? lampCommand
      : step.signal === "LampRequest" || step.signal === "driverAction"
        ? lampRequest
        : step.value;

  const nextStep = step.nextNodeId
    ? APPLICATION_SIMULATION_STEPS.find((s) => s.nodeId === step.nextNodeId)
    : null;

  return {
    signal: step.signal === "driverAction" ? "LampRequest" : step.signal,
    value,
    origin,
    currentLocation: locationMap[step.nodeId],
    next: nextStep ? locationMap[nextStep.nodeId] ?? nextStep.title : null,
  };
}

export function applySimulationStep(step: ApplicationSimulationStep): {
  applicationState: ApplicationSimulationState;
  currentNodeId: ApplicationSimulationNodeId;
  trace: TraceEvent;
  lampRequest?: LampValue;
  lampCommand?: LampValue;
} {
  return {
    applicationState: step.applicationState,
    currentNodeId: step.nodeId,
    trace: step.trace,
    lampRequest: step.lampRequest,
    lampCommand: step.lampCommand,
  };
}

export function canStepSimulation(
  stepIndex: number,
  isPlaying: boolean,
  isComplete: boolean
): boolean {
  if (isPlaying) return false;
  if (isComplete) return false;
  return stepIndex < getTotalApplicationSimulationSteps() - 1;
}

export function getNextStepIndex(stepIndex: number): number | null {
  if (stepIndex >= getTotalApplicationSimulationSteps() - 1) return null;
  return stepIndex + 1;
}

export function createIdleApplicationSimulation() {
  return {
    stepIndex: -1,
    lampRequest: "OFF" as LampValue,
    lampCommand: "OFF" as LampValue,
    applicationState: "IDLE" as ApplicationSimulationState,
    currentNodeId: null as ApplicationSimulationNodeId | null,
    traceEvents: [] as TraceEvent[],
    driverPressed: false,
  };
}

export function simulationDoesNotEnterBsw(stepIndex: number): boolean {
  const step = getApplicationSimulationStep(stepIndex);
  if (!step) return true;
  return step.nodeId !== "rteBoundary" || step.applicationState === "COMPLETE";
}

export const APPLICATION_SIMULATION_NODE_ORDER = NODE_ORDER;
