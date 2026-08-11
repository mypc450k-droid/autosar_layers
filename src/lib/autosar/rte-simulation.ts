import {
  RTE_SIMULATION_STEPS,
  getRteSimulationStep,
  getTotalRteSimulationSteps,
} from "./rte-simulation-data";
import type {
  LampValue,
  RteSimulationInspector,
  RteSimulationNodeId,
  RteSimulationState,
  RteSimulationStep,
  TraceEvent,
} from "./types";

const NODE_ORDER: RteSimulationNodeId[] = [
  "idle",
  "swc1Entry",
  "pathIdentified",
  "destination",
  "transferPrepared",
  "routed",
  "localPath",
  "receiver",
  "complete",
  "bswBoundary",
];

function nodeFirstIndex(nodeId: RteSimulationNodeId): number {
  return RTE_SIMULATION_STEPS.findIndex((s) => s.nodeId === nodeId);
}

function nodeLastIndex(nodeId: RteSimulationNodeId): number {
  let last = -1;
  RTE_SIMULATION_STEPS.forEach((s, i) => {
    if (s.nodeId === nodeId) last = i;
  });
  return last;
}

export function getRteNodePhase(
  nodeId: RteSimulationNodeId,
  currentStepIndex: number
): "none" | "pending" | "current" | "completed" {
  if (currentStepIndex < 0) return "none";

  const current = getRteSimulationStep(currentStepIndex);
  if (!current) return "none";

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

export function getRteConnectorPhase(
  stepIndex: number,
  currentStepIndex: number
): "none" | "active" | "completed" {
  if (currentStepIndex < 0) return "none";
  if (currentStepIndex > stepIndex) return "completed";
  if (currentStepIndex === stepIndex) return "active";
  return "none";
}

export function getRteInspector(
  stepIndex: number,
  lampCommand: LampValue
): RteSimulationInspector | null {
  if (stepIndex < 0) return null;
  const step = getRteSimulationStep(stepIndex);
  if (!step) return null;

  const locationMap: Record<RteSimulationNodeId, string> = {
    idle: "RTE Idle",
    swc1Entry: "RTE Entry (SWC1)",
    pathIdentified: "Path Lookup",
    destination: "Destination Resolver",
    transferPrepared: "Transfer Buffer",
    routed: "RTE Router",
    localPath: "Local Path",
    receiver: "CabinLampReceiver",
    complete: "RTE Complete",
    bswBoundary: "RTE → BSW Boundary",
  };

  const nextStep = step.nextNodeId
    ? RTE_SIMULATION_STEPS.find((s) => s.nodeId === step.nextNodeId)
    : null;

  return {
    signal: step.signal,
    value: step.signal === "LampCommand" ? lampCommand : step.value,
    origin: "SWC1",
    currentLocation: locationMap[step.nodeId],
    next: nextStep ? locationMap[nextStep.nodeId] ?? nextStep.title : null,
  };
}

export function applyRteSimulationStep(step: RteSimulationStep): {
  rteState: RteSimulationState;
  currentNodeId: RteSimulationNodeId;
  trace: TraceEvent;
  lampCommand?: LampValue;
} {
  return {
    rteState: step.rteState,
    currentNodeId: step.nodeId,
    trace: step.trace,
    lampCommand: step.lampCommand,
  };
}

export function canStepRteSimulation(
  stepIndex: number,
  isPlaying: boolean,
  isComplete: boolean
): boolean {
  if (isPlaying) return false;
  if (isComplete) return false;
  return stepIndex < getTotalRteSimulationSteps() - 1;
}

export function getRteNextStepIndex(stepIndex: number): number | null {
  if (stepIndex >= getTotalRteSimulationSteps() - 1) return null;
  return stepIndex + 1;
}

export function createIdleRteSimulation() {
  return {
    stepIndex: -1,
    lampCommand: "OFF" as LampValue,
    rteState: "IDLE" as RteSimulationState,
    currentNodeId: null as RteSimulationNodeId | null,
    traceEvents: [] as TraceEvent[],
    readyToStart: false,
  };
}

export function rteSimulationDoesNotEnterBsw(stepIndex: number): boolean {
  const step = getRteSimulationStep(stepIndex);
  if (!step) return true;
  return step.nodeId === "bswBoundary" && step.rteState === "BSW_BOUNDARY";
}

export const RTE_SIMULATION_NODE_ORDER = NODE_ORDER;
