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

export type ApplicationWorkspaceMode = "overview" | "explore";

export type ApplicationTopicId =
  | "overview"
  | "swc1"
  | "runnable"
  | "signals"
  | "ports"
  | "interfaces"
  | "events"
  | "sensor"
  | "actuator"
  | "complex-driver"
  | "boundary"
  | "rte-boundary"
  | "communication"
  | "why-autosar"
  | "sensor-vs-actuator"
  | "swc-vs-cdd"
  | "journey"
  | "simulation";

export type ApplicationJourneyFocusId =
  | "driver"
  | "lamp_request"
  | "swc1_main"
  | "lamp_command"
  | "pport_lamp_command"
  | "rte_boundary"
  | "interface"
  | "rport_driver_request";

export interface ApplicationLayerDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  why: string;
  conceptualLearning: boolean;
  softwareComponentStyle: string;
  layeredStyleBelow: string;
}

export interface SoftwareComponentModel extends SwcDefinition {
  purpose: string;
  educationalSimulation: boolean;
}

export interface SensorActuatorComponent {
  id: string;
  name: string;
  kind: "sensor" | "actuator";
  title: string;
  description: string;
  educationalExample: boolean;
  abstractionWhy: string;
  sourceNote: string;
  flow: string[];
}

export interface ApplicationComplexDriver {
  id: string;
  name: string;
  description: string;
  sourceExamples: string[];
  spansNote: string;
  educationalSimulation: boolean;
  connections: string[];
}

export interface ApplicationInterfaceType {
  id: string;
  name: string;
  whatIsIt: string;
  whereUsed: string;
  simpleExample: string | null;
  sourceSupported: boolean;
}

export interface ApplicationLearningTopic {
  id: string;
  order: number;
  title: string;
  topicId: ApplicationTopicId;
}

export interface ApplicationJourneyStep {
  id: string;
  stepNumber: number;
  title: string;
  focusId: ApplicationJourneyFocusId;
  stage: string;
  explanation: string;
  signal: string;
  valueHint: string;
  trace: TraceEvent;
  lampCommand?: LampValue;
  studioLocation?: StudioSignalLocation;
  executionState?: RunnableExecutionState;
  educationalSimulation: boolean;
}

export interface ApplicationSearchEntry {
  id: string;
  label: string;
  topicId: ApplicationTopicId;
  keywords: string[];
}

export type ApplicationSearchResultKind = "module" | "application";

export type UnifiedSearchResultKind = ApplicationSearchResultKind | "rte";

export type ApplicationSimulationNodeId =
  | "driver"
  | "lampRequest"
  | "lampRequestTravel"
  | "rPort"
  | "swc1"
  | "swc1Main"
  | "appLogic"
  | "lampCommand"
  | "pPort"
  | "interface"
  | "rteBoundary";

export type ApplicationSimulationState =
  | "IDLE"
  | "WAITING_FOR_DRIVER"
  | "INPUT_RECEIVED"
  | "SWC1_ACTIVE"
  | "RUNNABLE_RUNNING"
  | "LOGIC_EXECUTING"
  | "OUTPUT_GENERATED"
  | "OUTPUT_PROVIDED"
  | "RTE_BOUNDARY_REACHED"
  | "COMPLETE";

export interface ApplicationSimulationStep {
  id: string;
  stepNumber: number;
  nodeId: ApplicationSimulationNodeId;
  applicationState: ApplicationSimulationState;
  title: string;
  signal: string;
  value: string;
  status: string;
  explanation: string;
  why: string;
  whatHappened: string;
  whyItMatters: string;
  nextNodeId: ApplicationSimulationNodeId | null;
  trace: TraceEvent;
  delayMs: number;
  lampRequest?: LampValue;
  lampCommand?: LampValue;
  packetLabel?: string;
  packetFrom?: ApplicationSimulationNodeId;
  packetTo?: ApplicationSimulationNodeId;
  educationalSimulation: boolean;
}

export interface ApplicationSimulationInspector {
  signal: string;
  value: string;
  origin: string;
  currentLocation: string;
  next: string | null;
}

export type RteWorkspaceMode = "overview" | "explore" | "simulate";

export type RteTopicId =
  | "overview"
  | "what-is-rte"
  | "vfb-vs-rte"
  | "generation"
  | "api"
  | "sender-receiver"
  | "client-server"
  | "intra-ecu"
  | "inter-ecu"
  | "routing"
  | "runnables"
  | "scheduling"
  | "partitioning"
  | "mode-management"
  | "transformers"
  | "boundaries"
  | "rte-vs-bsw"
  | "rte-vs-pdur"
  | "communication"
  | "simulation";

export interface RteLayerDefinition {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  why: string;
  conceptualLearning: boolean;
  vfbRole: string;
  bswBoundary: string;
}

export interface RteLearningTopic {
  id: string;
  order: number;
  title: string;
  topicId: RteTopicId;
}

export interface RteSearchEntry {
  id: string;
  label: string;
  topicId: RteTopicId;
  keywords: string[];
}

export type RteSearchResultKind = "rte";

export interface UnifiedSearchResult {
  kind: UnifiedSearchResultKind;
  label: string;
  moduleId?: AutosarModuleId;
  layerId?: SignalPathNodeId;
  topicId?: ApplicationTopicId | RteTopicId;
}

export type RteSimulationNodeId =
  | "idle"
  | "swc1Entry"
  | "pathIdentified"
  | "destination"
  | "transferPrepared"
  | "routed"
  | "localPath"
  | "receiver"
  | "complete"
  | "bswBoundary";

export type RteSimulationState =
  | "IDLE"
  | "INPUT_AT_RTE"
  | "PATH_IDENTIFIED"
  | "DESTINATION_FOUND"
  | "TRANSFER_PREPARED"
  | "ROUTED"
  | "LOCAL_PATH"
  | "DELIVERED"
  | "COMPLETE"
  | "BSW_BOUNDARY";

export interface RteSimulationStep {
  id: string;
  stepNumber: number;
  nodeId: RteSimulationNodeId;
  rteState: RteSimulationState;
  title: string;
  signal: string;
  value: string;
  status: string;
  explanation: string;
  why: string;
  whatHappened: string;
  whyItMatters: string;
  nextNodeId: RteSimulationNodeId | null;
  trace: TraceEvent;
  delayMs: number;
  lampCommand?: LampValue;
  packetLabel?: string;
  packetFrom?: RteSimulationNodeId;
  packetTo?: RteSimulationNodeId;
  educationalSimulation: boolean;
}

export interface RteSimulationInspector {
  signal: string;
  value: string;
  origin: string;
  currentLocation: string;
  next: string | null;
}
