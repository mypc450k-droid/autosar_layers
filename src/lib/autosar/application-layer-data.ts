import { SWC1_DEFINITION } from "./swc1-studio-data";
import type {
  ApplicationComplexDriver,
  ApplicationInterfaceType,
  ApplicationJourneyStep,
  ApplicationLayerDefinition,
  ApplicationLearningTopic,
  ApplicationSearchEntry,
  SensorActuatorComponent,
  SoftwareComponentModel,
} from "./types";

export const APPLICATION_LAYER: ApplicationLayerDefinition = {
  id: "application-layer",
  title: "Application Layer",
  subtitle: "Where vehicle functionality is implemented.",
  description:
    "This is where vehicle-function software lives. Our example uses SWC1 to control a Cabin Lamp.",
  why:
    "Because the same application idea should not need to be rewritten for every ECU hardware implementation.",
  conceptualLearning: true,
  softwareComponentStyle:
    "Above the RTE, AUTOSAR uses a component-oriented architecture.",
  layeredStyleBelow:
    "Below the RTE, the Basic Software uses layered architecture.",
};

export const SWC1_MODEL: SoftwareComponentModel = {
  ...SWC1_DEFINITION,
  purpose: "Cabin Lamp Control",
  educationalSimulation: true,
};

export const SENSOR_SWC: SensorActuatorComponent = {
  id: "cabin_temperature_sensor",
  name: "CabinTemperatureSensor",
  kind: "sensor",
  title: "Sensor Software Component",
  description:
    "A Sensor/Actuator AUTOSAR Software Component is a specific type of AUTOSAR Software Component for sensor evaluation and actuator control.",
  educationalExample: true,
  abstractionWhy:
    "The Sensor SW-C helps abstract the physical sensor behavior from the application.",
  sourceNote:
    "The source describes abstraction from specific physical properties of hardware sensors and actuators.",
  flow: ["Physical Sensor", "Sensor SW-C", "RTE", "Application SW-C"],
};

export const ACTUATOR_SWC: SensorActuatorComponent = {
  id: "cabin_lamp_actuator",
  name: "CabinLampActuator",
  kind: "actuator",
  title: "Actuator Software Component",
  description:
    "A Sensor/Actuator AUTOSAR Software Component is a specific type of AUTOSAR Software Component for sensor evaluation and actuator control.",
  educationalExample: true,
  abstractionWhy:
    "The Actuator SW-C helps separate application decisions from actuator hardware details.",
  sourceNote:
    "The exact implementation path depends on the ECU architecture and configuration.",
  flow: [
    "Application",
    "Actuator SW-C",
    "RTE",
    "Basic Software / I/O path",
    "Hardware",
  ],
};

export const COMPLEX_DRIVER: ApplicationComplexDriver = {
  id: "complex_driver",
  name: "Complex Driver",
  description:
    "A Complex Driver provides special-purpose functionality that may need direct or special access to hardware.",
  sourceExamples: [
    "Injection control",
    "Electric valve control",
    "Incremental position detection",
  ],
  spansNote:
    "Complex Drivers may be application, µC and ECU hardware dependent and can span from hardware to the RTE.",
  educationalSimulation: true,
  connections: ["Application / RTE", "Complex Driver", "µC", "special peripheral"],
};

export const INTERFACE_TYPES: ApplicationInterfaceType[] = [
  {
    id: "autosar-interface",
    name: "AUTOSAR Interface",
    whatIsIt:
      "Describes information exchanged between software components and/or BSW modules.",
    whereUsed: "Between AUTOSAR Software Components and between SW-Cs and BSW.",
    simpleExample: "LampControlInterface (fictional learning example)",
    sourceSupported: true,
  },
  {
    id: "standardized-autosar-interface",
    name: "Standardized AUTOSAR Interface",
    whatIsIt:
      "A standardized AUTOSAR Interface defined in the AUTOSAR specifications.",
    whereUsed: "Where standardized AUTOSAR interfaces are specified.",
    simpleExample: null,
    sourceSupported: true,
  },
  {
    id: "standardized-interface",
    name: "Standardized Interface",
    whatIsIt:
      "A standardized interface as distinguished from AUTOSAR-specific interface types in the layered architecture.",
    whereUsed: "Referenced in the layered architecture documentation.",
    simpleExample: null,
    sourceSupported: true,
  },
];

export const LAMP_CONTROL_INTERFACE = {
  id: "lamp_control_interface",
  name: "LampControlInterface",
  fictionalExample: true,
  dataElements: ["LampRequest", "LampCommand"],
  explanation:
    "An AUTOSAR Interface describes information exchanged between software components and/or BSW modules.",
};

export const LEARNING_TOPICS: ApplicationLearningTopic[] = [
  { id: "what-is-swc", order: 1, title: "What is an SW-C?", topicId: "swc1" },
  { id: "swc1", order: 2, title: "SWC1", topicId: "swc1" },
  { id: "runnable", order: 3, title: "Runnable", topicId: "runnable" },
  { id: "io", order: 4, title: "Input / Output", topicId: "signals" },
  { id: "ports", order: 5, title: "Ports", topicId: "ports" },
  { id: "interfaces", order: 6, title: "Interfaces", topicId: "interfaces" },
  { id: "events", order: 7, title: "Events / Trigger", topicId: "events" },
  { id: "sensor", order: 8, title: "Sensor SW-C", topicId: "sensor" },
  { id: "actuator", order: 9, title: "Actuator SW-C", topicId: "actuator" },
  { id: "cdd", order: 10, title: "Complex Driver", topicId: "complex-driver" },
  {
    id: "component-vs-layered",
    order: 11,
    title: "Component vs Layered Architecture",
    topicId: "boundary",
  },
  {
    id: "rte-boundary",
    order: 12,
    title: "Application ↔ RTE boundary",
    topicId: "rte-boundary",
  },
  {
    id: "simulation",
    order: 13,
    title: "Application Simulation",
    topicId: "simulation",
  },
];

export const APPLICATION_JOURNEY_STEPS: ApplicationJourneyStep[] = [
  {
    id: "journey-driver",
    stepNumber: 1,
    title: "Driver Request",
    focusId: "driver",
    stage: "INPUT RECEIVED",
    explanation: "The driver changes LampRequest in this educational simulation.",
    signal: "LampRequest",
    valueHint: "ON",
    trace: { time: "00.000", message: "DriverRequest changed → ON" },
    educationalSimulation: true,
  },
  {
    id: "journey-input-swc1",
    stepNumber: 2,
    title: "Input enters SWC1",
    focusId: "lamp_request",
    stage: "INPUT RECEIVED",
    explanation: "LampRequest enters SWC1 through the receive path.",
    signal: "LampRequest",
    valueHint: "ON",
    trace: { time: "00.100", message: "LampRequest enters SWC1" },
    studioLocation: "r-port",
    executionState: "triggered",
    educationalSimulation: true,
  },
  {
    id: "journey-trigger",
    stepNumber: 3,
    title: "Runnable triggered",
    focusId: "swc1_main",
    stage: "RUNNABLE TRIGGERED",
    explanation: "SWC1_Main is triggered by the driver request change.",
    signal: "LampRequest",
    valueHint: "ON",
    trace: { time: "00.200", message: "SWC1_Main triggered" },
    studioLocation: "swc1_main",
    executionState: "triggered",
    educationalSimulation: true,
  },
  {
    id: "journey-runnable-exec",
    stepNumber: 4,
    title: "Runnable executes",
    focusId: "swc1_main",
    stage: "RUNNABLE TRIGGERED",
    explanation: "SWC1_Main begins execution in this learning model.",
    signal: "LampRequest",
    valueHint: "ON",
    trace: { time: "00.300", message: "SWC1_Main execution started" },
    studioLocation: "swc1_main",
    executionState: "running",
    educationalSimulation: true,
  },
  {
    id: "journey-logic",
    stepNumber: 5,
    title: "Application logic",
    focusId: "swc1_main",
    stage: "APPLICATION LOGIC",
    explanation: "Application logic evaluates Request = ON in this educational simulation.",
    signal: "LampRequest",
    valueHint: "ON",
    trace: { time: "00.400", message: "Application logic evaluated" },
    studioLocation: "swc1_main",
    executionState: "running",
    educationalSimulation: true,
  },
  {
    id: "journey-output-gen",
    stepNumber: 6,
    title: "Output generated",
    focusId: "lamp_command",
    stage: "OUTPUT GENERATED",
    explanation: "LampCommand is generated as ON.",
    signal: "LampCommand",
    valueHint: "ON",
    lampCommand: "ON",
    trace: { time: "00.500", message: "LampCommand generated → ON" },
    studioLocation: "p-port",
    executionState: "output_generated",
    educationalSimulation: true,
  },
  {
    id: "journey-output-leave",
    stepNumber: 7,
    title: "Output leaves SWC1",
    focusId: "pport_lamp_command",
    stage: "OUTPUT GENERATED",
    explanation: "LampCommand leaves SWC1 through the provide port path.",
    signal: "LampCommand",
    valueHint: "ON",
    trace: { time: "00.600", message: "LampCommand leaves SWC1" },
    studioLocation: "p-port",
    executionState: "output_generated",
    educationalSimulation: true,
  },
  {
    id: "journey-rte-boundary",
    stepNumber: 8,
    title: "RTE boundary",
    focusId: "rte_boundary",
    stage: "AT RTE BOUNDARY",
    explanation:
      "Output reaches the RTE boundary — communication toward lower software begins here.",
    signal: "LampCommand",
    valueHint: "ON",
    trace: { time: "00.700", message: "Output reaches RTE boundary" },
    studioLocation: "rte",
    executionState: "completed",
    educationalSimulation: true,
  },
];

export const APPLICATION_SEARCH_ENTRIES: ApplicationSearchEntry[] = [
  { id: "swc1", label: "SWC1", topicId: "swc1", keywords: ["swc1", "application software component"] },
  { id: "swc1_main", label: "SWC1_Main", topicId: "runnable", keywords: ["swc1_main", "runnable"] },
  { id: "lamp_request", label: "LampRequest", topicId: "signals", keywords: ["lamprequest", "lamp request", "input"] },
  { id: "lamp_command", label: "LampCommand", topicId: "signals", keywords: ["lampcommand", "lamp command", "output"] },
  { id: "r_port", label: "R-Port", topicId: "ports", keywords: ["r-port", "rport", "receive port"] },
  { id: "p_port", label: "P-Port", topicId: "ports", keywords: ["p-port", "pport", "provide port"] },
  { id: "autosar_interface", label: "AUTOSAR Interface", topicId: "interfaces", keywords: ["interface", "autosar interface", "lampcontrol"] },
  { id: "sensor_swc", label: "Sensor SW-C", topicId: "sensor", keywords: ["sensor", "sensor sw-c", "sensor software component"] },
  { id: "actuator_swc", label: "Actuator SW-C", topicId: "actuator", keywords: ["actuator", "actuator sw-c"] },
  { id: "complex_driver", label: "Complex Driver", topicId: "complex-driver", keywords: ["complex driver", "cdd"] },
  { id: "application_layer", label: "Application Layer", topicId: "overview", keywords: ["application layer", "application"] },
];

export function getApplicationLayer(): ApplicationLayerDefinition {
  return APPLICATION_LAYER;
}

export function getSwc1Model(): SoftwareComponentModel {
  return SWC1_MODEL;
}

export function getApplicationJourneySteps(): ApplicationJourneyStep[] {
  return APPLICATION_JOURNEY_STEPS;
}

export function getTotalApplicationJourneySteps(): number {
  return APPLICATION_JOURNEY_STEPS.length;
}

export function searchApplicationConcepts(query: string): ApplicationSearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return APPLICATION_SEARCH_ENTRIES.filter(
    (entry) =>
      entry.label.toLowerCase().includes(q) ||
      entry.keywords.some((k) => k.includes(q))
  );
}

export function getLearningTopics(): ApplicationLearningTopic[] {
  return LEARNING_TOPICS;
}
