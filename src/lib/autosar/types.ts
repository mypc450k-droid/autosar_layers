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

export type ExecutionMode = "auto" | "step";

export interface SimulationStepDefinition {
  id: string;
  state: SimulationState;
  nodeId: SignalPathNodeId;
  title: string;
  signal: string;
  action: string;
  explanation: string;
  why: string;
  nextStepTitle: string | null;
  trace: TraceEvent;
  lampCommand?: LampValue;
  moduleHint?: string;
  resourceHint?: string;
  displayValue?: string;
  completedSummary?: string;
  delayMs: number;
  educationalSimulation: boolean;
}

export interface StepExecutionDetails {
  stepNumber: number;
  totalSteps: number;
  title: string;
  signal: string;
  value: LampValue;
  action: string;
  explanation: string;
  why: string;
  nextStepTitle: string | null;
  justCompleted: string | null;
  moduleHint?: string;
  resourceHint?: string;
  displayValue?: string;
  educationalSimulation: boolean;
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

export type RunnableExecutionState =
  | "idle"
  | "triggered"
  | "running"
  | "output_generated"
  | "completed";

export type StudioSignalLocation =
  | "driver"
  | "r-port"
  | "interface"
  | "swc1"
  | "swc1_main"
  | "p-port"
  | "rte"
  | null;

export type PortDirection = "R-Port" | "P-Port";

export interface SwcPort {
  id: string;
  name: string;
  direction: PortDirection;
  portKind: "receive" | "provide";
  interfaceId: string;
  signalId: string;
  educationalSimulation: boolean;
}

export interface SwcRunnable {
  id: string;
  name: string;
  trigger: string;
  inputs: string[];
  outputs: string[];
  processing: string;
}

export interface SwcInterface {
  id: string;
  name: string;
  dataElements: string[];
  fictionalExample: boolean;
}

export interface SwcSignalDef {
  id: string;
  name: string;
  origin: string;
  destination: string;
  type: "Input" | "Output";
}

export interface SwcDefinition {
  id: string;
  name: string;
  type: string;
  description: string;
  layer: string;
  runnables: SwcRunnable[];
  ports: SwcPort[];
  interfaces: SwcInterface[];
  events: string[];
  signals: SwcSignalDef[];
  whyUseComponent: string;
  whyNotDirectHardware: string;
}

export interface StudioTraceStep {
  delayMs: number;
  location: StudioSignalLocation;
  executionState: RunnableExecutionState;
  trace: TraceEvent;
  lampCommand?: LampValue;
}

export interface StudioSignalInspectorInfo {
  signal: string;
  value: LampValue;
  type: string;
  origin: string;
  destination: string;
  currentLocation: string;
}
