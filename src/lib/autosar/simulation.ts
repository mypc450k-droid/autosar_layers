import { AUTOSAR_NODES, getNodeDisplayName, getNextNodeId } from "./architecture";
import type {
  LampValue,
  SignalPathNodeId,
  SignalStatusInfo,
  SimulationState,
  SimulationStepDefinition,
  StepExecutionDetails,
  TraceEvent,
} from "./types";

function whyFor(nodeId: SignalPathNodeId): string {
  const node = AUTOSAR_NODES[nodeId];
  return node.why ?? node.simpleExplanation;
}

export const SIGNAL_DEBUG_STEPS: SimulationStepDefinition[] = [
  {
    id: "step-swc1",
    state: "at_swc",
    nodeId: "swc1",
    title: "SWC1",
    signal: "LampCommand",
    action: "Application logic generated output",
    explanation:
      "SWC1_Main evaluates the driver request and generates LampCommand in this educational journey.",
    why: whyFor("swc1"),
    nextStepTitle: "RTE",
    trace: { time: "00.000", message: "SWC1_Main started" },
    lampCommand: "ON",
    completedSummary: "SWC1 generated LampCommand = ON",
    delayMs: 0,
    educationalSimulation: true,
  },
  {
    id: "step-rte",
    state: "at_rte",
    nodeId: "rte",
    title: "RTE",
    signal: "LampCommand",
    action: "Application communication path",
    explanation:
      "The RTE routes application output toward lower AUTOSAR software in this educational simulation.",
    why: whyFor("rte"),
    nextStepTitle: "BSW Services",
    trace: { time: "00.100", message: "RTE communication" },
    completedSummary: "RTE routed LampCommand",
    delayMs: 100,
    educationalSimulation: true,
  },
  {
    id: "step-bsw",
    state: "at_services",
    nodeId: "bsw-services",
    title: "BSW Services",
    signal: "LampCommand",
    action: "BSW service layer processing",
    explanation:
      "The signal is passing through the AUTOSAR Basic Software service layer in this educational journey.",
    why: whyFor("bsw-services"),
    nextStepTitle: "ECU Abstraction",
    trace: { time: "00.200", message: "BSW processing" },
    completedSummary: "BSW Services processed LampCommand",
    delayMs: 200,
    educationalSimulation: true,
  },
  {
    id: "step-ecu",
    state: "at_ecu_abstraction",
    nodeId: "ecu-abstraction",
    title: "ECU Abstraction",
    signal: "LampCommand",
    action: "ECU hardware abstraction routing",
    explanation:
      "ECU Abstraction hides ECU-specific hardware details while routing the output path.",
    why: whyFor("ecu-abstraction"),
    nextStepTitle: "MCAL",
    trace: { time: "00.300", message: "ECU Abstraction routing output" },
    completedSummary: "ECU Abstraction routed output",
    delayMs: 300,
    educationalSimulation: true,
  },
  {
    id: "step-mcal",
    state: "at_mcal",
    nodeId: "mcal",
    title: "MCAL",
    signal: "LampCommand",
    action: "Digital I/O access",
    explanation:
      "MCAL Dio processes the digital output request toward the microcontroller pin.",
    why: whyFor("mcal"),
    nextStepTitle: "Microcontroller",
    moduleHint: "Dio",
    completedSummary: "MCAL Dio processed digital output",
    trace: { time: "00.400", message: "MCAL Dio processing" },
    delayMs: 400,
    educationalSimulation: true,
  },
  {
    id: "step-mcu",
    state: "at_microcontroller",
    nodeId: "microcontroller",
    title: "Microcontroller",
    signal: "LampCommand",
    action: "Physical output control",
    explanation:
      "The microcontroller GPIO resource drives the physical output in this educational simulation.",
    why: whyFor("microcontroller"),
    nextStepTitle: "Cabin Lamp",
    resourceHint: "GPIO",
    displayValue: "HIGH",
    completedSummary: "Microcontroller GPIO set HIGH",
    trace: { time: "00.500", message: "GPIO = HIGH" },
    delayMs: 500,
    educationalSimulation: true,
  },
  {
    id: "step-lamp",
    state: "completed",
    nodeId: "cabin-lamp",
    title: "Cabin Lamp",
    signal: "LampCommand",
    action: "Physical lamp ON",
    explanation: "The cabin lamp is energized as the final step of this journey.",
    why: whyFor("cabin-lamp"),
    nextStepTitle: null,
    trace: { time: "00.600", message: "Cabin Lamp = ON" },
    delayMs: 600,
    educationalSimulation: true,
  },
];

/** Legacy export — AUTO mode uses the same canonical steps */
export const SIMULATION_STEPS = SIGNAL_DEBUG_STEPS;

export const STEP_DURATION_MS = 400;
export const AUTO_ANIMATION_SCALE = 5;

export function getTotalSignalSteps(): number {
  return SIGNAL_DEBUG_STEPS.length;
}

export function getStepByIndex(index: number): SimulationStepDefinition | null {
  return SIGNAL_DEBUG_STEPS[index] ?? null;
}

export function simulationStateToNodeId(
  state: SimulationState
): SignalPathNodeId | null {
  const map: Partial<Record<SimulationState, SignalPathNodeId>> = {
    at_swc: "swc1",
    at_rte: "rte",
    at_services: "bsw-services",
    at_ecu_abstraction: "ecu-abstraction",
    at_mcal: "mcal",
    at_microcontroller: "microcontroller",
    completed: "cabin-lamp",
  };
  return map[state] ?? null;
}

export function canRunSignal(
  lampRequest: LampValue,
  simulationState: SimulationState,
  autoRunning: boolean
): boolean {
  return lampRequest === "ON" && simulationState === "idle" && !autoRunning;
}

export function canStepSignal(
  lampRequest: LampValue,
  simulationState: SimulationState,
  stepIndex: number,
  autoRunning: boolean
): boolean {
  if (autoRunning) return false;
  if (simulationState === "completed") return false;
  if (stepIndex >= SIGNAL_DEBUG_STEPS.length - 1) return false;
  if (simulationState === "idle" && stepIndex === -1) {
    return lampRequest === "ON";
  }
  return simulationState !== "idle" && stepIndex >= 0;
}

export function isSimulationActive(
  simulationState: SimulationState,
  autoRunning: boolean
): boolean {
  return autoRunning || (simulationState !== "idle" && simulationState !== "completed");
}

export function getNextStepIndex(
  stepIndex: number,
  simulationState: SimulationState
): number | null {
  if (simulationState === "completed") return null;
  if (stepIndex >= SIGNAL_DEBUG_STEPS.length - 1) return null;
  if (simulationState === "idle" && stepIndex === -1) return 0;
  if (stepIndex >= 0 && stepIndex < SIGNAL_DEBUG_STEPS.length - 1) {
    return stepIndex + 1;
  }
  return null;
}

export function applyStepDefinition(
  step: SimulationStepDefinition
): {
  simulationState: SimulationState;
  currentNodeId: SignalPathNodeId;
  trace: TraceEvent;
  lampCommand?: LampValue;
  cabinLampOn: boolean;
} {
  return {
    simulationState: step.state,
    currentNodeId: step.nodeId,
    trace: step.trace,
    lampCommand: step.lampCommand,
    cabinLampOn: step.state === "completed",
  };
}

export function getJustCompletedMessage(stepIndex: number): string | null {
  if (stepIndex <= 0) return null;
  const prev = SIGNAL_DEBUG_STEPS[stepIndex - 1];
  const summary = prev.completedSummary ?? prev.trace.message;
  return `✓ ${summary}`;
}

export function getStepExecutionDetails(
  stepIndex: number,
  lampCommand: LampValue
): StepExecutionDetails | null {
  if (stepIndex < 0 || stepIndex >= SIGNAL_DEBUG_STEPS.length) return null;
  const step = SIGNAL_DEBUG_STEPS[stepIndex];
  const value: LampValue =
    step.lampCommand ??
    (lampCommand === "ON" || stepIndex > 0 ? lampCommand : "OFF");

  return {
    stepNumber: stepIndex + 1,
    totalSteps: SIGNAL_DEBUG_STEPS.length,
    title: step.title,
    signal: step.signal,
    value,
    action: step.action,
    explanation: step.explanation,
    why: step.why,
    nextStepTitle: step.nextStepTitle,
    justCompleted: getJustCompletedMessage(stepIndex),
    moduleHint: step.moduleHint,
    resourceHint: step.resourceHint,
    displayValue: step.displayValue,
    educationalSimulation: step.educationalSimulation,
  };
}

export function getNodeExecutionPhase(
  nodeId: SignalPathNodeId,
  stepIndex: number,
  simulationState: SimulationState
): "none" | "pending" | "current" | "completed" {
  if (simulationState === "idle" && stepIndex === -1) return "none";

  const nodeStepIndex = SIGNAL_DEBUG_STEPS.findIndex((s) => s.nodeId === nodeId);
  if (nodeStepIndex < 0) return "none";

  if (simulationState === "completed") {
    return nodeStepIndex <= SIGNAL_DEBUG_STEPS.length - 1 ? "completed" : "none";
  }

  if (stepIndex < 0 && simulationState === "running") {
    return nodeStepIndex === 0 ? "current" : "pending";
  }

  if (nodeStepIndex < stepIndex) return "completed";
  if (nodeStepIndex === stepIndex) return "current";
  return "pending";
}

export function getSignalStatus(
  simulationState: SimulationState,
  lampCommand: LampValue,
  stepIndex: number
): SignalStatusInfo | null {
  const nodeId =
    stepIndex >= 0
      ? SIGNAL_DEBUG_STEPS[stepIndex]?.nodeId
      : simulationStateToNodeId(simulationState);
  if (!nodeId || simulationState === "idle" && stepIndex < 0) return null;

  const nextId = getNextNodeId(nodeId);
  const value =
    simulationState === "completed" || lampCommand === "ON" ? "ON" : "OFF";

  return {
    currentComponent: getNodeDisplayName(nodeId),
    signal: "LampCommand",
    value,
    direction: "DOWN",
    next: nextId ? getNodeDisplayName(nextId) : null,
  };
}

export function getInitialTrace(): TraceEvent[] {
  return [];
}

export function createIdleState() {
  return {
    lampRequest: "OFF" as LampValue,
    lampCommand: "OFF" as LampValue,
    simulationState: "idle" as SimulationState,
    currentNodeId: null as SignalPathNodeId | null,
    traceEvents: getInitialTrace(),
    selectedNodeId: null as SignalPathNodeId | null,
    cabinLampOn: false,
    stepIndex: -1,
    executionMode: "auto" as const,
    autoRunning: false,
  };
}
