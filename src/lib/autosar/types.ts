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

export type JourneyId = "cabin-lamp-local-io" | "can-communication";

export type ExplorerViewMode = "overview" | "explore";

export type AutosarModuleId = string;

export interface AutosarModule {
  id: AutosarModuleId;
  name: string;
  parentLayerId: SignalPathNodeId;
  category: string;
  role: string;
  description?: string;
  participatesInJourneys: JourneyId[];
  nextJourney?: JourneyId;
  nextJourneyLabel?: string;
  interfaces?: string[];
  conceptualApi?: boolean;
}

export interface AutosarNode {
  id: SignalPathNodeId;
  name: string;
  layer: AutosarLayer;
  layerLabel: string;
  description: string;
  simpleExplanation: string;
  why?: string;
  whatIsIt?: string;
  whyHere?: string;
  whatDoesItDo?: string;
  inputs?: string[];
  outputs?: string[];
  children?: string[];
  detailLines?: string[];
  moduleIds?: AutosarModuleId[];
  overviewLabel?: string;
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
  activeModuleId?: AutosarModuleId;
}

export interface SignalStatusInfo {
  currentComponent: string;
  signal: string;
  value: LampValue;
  direction: "DOWN";
  next: string | null;
}

export interface ModuleSearchResult {
  moduleId: AutosarModuleId;
  layerId: SignalPathNodeId;
  module: AutosarModule;
}
