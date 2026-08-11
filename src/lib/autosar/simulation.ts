import { getNextNodeId, getNodeDisplayName } from "./architecture";
import type {
  LampValue,
  SignalPathNodeId,
  SignalStatusInfo,
  SimulationState,
  SimulationStep,
  TraceEvent,
} from "./types";

export const SIMULATION_STEPS: SimulationStep[] = [
  {
    state: "at_swc",
    nodeId: "swc1",
    delayMs: 0,
    trace: { time: "00.000", message: "SWC1_Main started" },
  },
  {
    state: "at_swc",
    nodeId: "swc1",
    delayMs: 100,
    trace: { time: "00.100", message: "LampRequest = ON" },
  },
  {
    state: "at_swc",
    nodeId: "swc1",
    delayMs: 200,
    trace: { time: "00.200", message: "SWC1 generated LampCommand = ON" },
    lampCommand: "ON",
  },
  {
    state: "at_rte",
    nodeId: "rte",
    delayMs: 300,
    trace: { time: "00.300", message: "RTE received LampCommand" },
  },
  {
    state: "at_services",
    nodeId: "bsw-services",
    delayMs: 400,
    trace: { time: "00.400", message: "BSW Services processing" },
  },
  {
    state: "at_ecu_abstraction",
    nodeId: "ecu-abstraction",
    delayMs: 500,
    trace: { time: "00.500", message: "ECU Abstraction routing output" },
  },
  {
    state: "at_mcal",
    nodeId: "mcal",
    delayMs: 600,
    trace: { time: "00.600", message: "MCAL Dio processing" },
  },
  {
    state: "at_microcontroller",
    nodeId: "microcontroller",
    delayMs: 700,
    trace: { time: "00.700", message: "GPIO = HIGH" },
  },
  {
    state: "completed",
    nodeId: "cabin-lamp",
    delayMs: 800,
    trace: { time: "00.800", message: "Cabin Lamp = ON" },
  },
];

export const STEP_DURATION_MS = 400;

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
  simulationState: SimulationState
): boolean {
  return lampRequest === "ON" && simulationState === "idle";
}

export function isSimulationActive(simulationState: SimulationState): boolean {
  return simulationState !== "idle" && simulationState !== "completed";
}

export function getSignalStatus(
  simulationState: SimulationState,
  lampCommand: LampValue
): SignalStatusInfo | null {
  const nodeId = simulationStateToNodeId(simulationState);
  if (!nodeId || simulationState === "idle") return null;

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
  };
}
