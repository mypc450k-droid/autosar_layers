export type LampValue = "OFF" | "ON";

export type SimulationState =
  | "idle"
  | "running"
  | "at_swc"
  | "at_rte"
  | "at_services"
  | "at_ecu_abstraction"
  | "at_mcal"
  | "at_microcontroller"
  | "completed";

export type AutosarLayer =
  | "application"
  | "rte"
  | "bsw-services"
  | "bsw-ecu-abstraction"
  | "bsw-mcal"
  | "hardware"
  | "physical";

export type SignalPathNodeId =
  | "swc1"
  | "rte"
  | "bsw-services"
  | "ecu-abstraction"
  | "mcal"
  | "microcontroller"
  | "cabin-lamp";

export interface AutosarNode {
  id: SignalPathNodeId;
  name: string;
  layer: AutosarLayer;
  layerLabel: string;
  description: string;
  simpleExplanation: string;
  whatIsIt?: string;
  whyHere?: string;
  whatDoesItDo?: string;
  inputs?: string[];
  outputs?: string[];
  children?: string[];
  detailLines?: string[];
}

export interface TraceEvent {
  time: string;
  message: string;
}

export interface SimulationStep {
  state: SimulationState;
  nodeId: SignalPathNodeId;
  delayMs: number;
  trace: TraceEvent;
  lampCommand?: LampValue;
}

export interface SignalStatusInfo {
  currentComponent: string;
  signal: string;
  value: LampValue;
  direction: "DOWN";
  next: string | null;
}
