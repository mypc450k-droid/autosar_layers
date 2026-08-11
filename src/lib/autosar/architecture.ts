import type { AutosarNode, SignalPathNodeId } from "./types";

export const SIGNAL_PATH: SignalPathNodeId[] = [
  "swc1",
  "rte",
  "bsw-services",
  "ecu-abstraction",
  "mcal",
  "microcontroller",
  "cabin-lamp",
];

export const OVERVIEW_LAYER_IDS: SignalPathNodeId[] = [
  "swc1",
  "rte",
  "bsw-services",
  "ecu-abstraction",
  "mcal",
  "microcontroller",
];

export const AUTOSAR_NODES: Record<SignalPathNodeId, AutosarNode> = {
  swc1: {
    id: "swc1",
    name: "SWC1",
    overviewLabel: "Application",
    layer: "application",
    layerLabel: "Application Layer",
    why: "The application component decides what the vehicle function should do.",
    whatIsIt: "An Application Software Component.",
    whyHere:
      "SWC1 contains application logic. It should not directly depend on specific microcontroller hardware.",
    whatDoesItDo:
      "It decides whether the cabin lamp should be ON or OFF.",
    description: "Application Software Component controlling the cabin lamp.",
    simpleExplanation:
      "SWC1 contains the application logic. It should not know the specific microcontroller hardware.",
    inputs: ["LampRequest"],
    outputs: ["LampCommand"],
    moduleIds: ["swc1", "swc1_main"],
    detailLines: [
      "Driver Request",
      "     ↓",
      "SWC1_Main",
      "     ↓",
      "LampCommand",
    ],
  },
  rte: {
    id: "rte",
    name: "RTE",
    overviewLabel: "RTE",
    layer: "rte",
    layerLabel: "Runtime Environment",
    why: "The RTE provides the communication path between the application component and AUTOSAR software.",
    description: "Communication bridge between application and BSW.",
    simpleExplanation:
      "The RTE is the communication bridge between the application software and the AUTOSAR Basic Software.",
    moduleIds: ["rte"],
    detailLines: [
      "SWC1",
      " ↓",
      "RTE",
      " ↓",
      "BSW",
      "",
      "CONCEPTUAL SIMULATION API",
      "Rte_Write_LampCommand()",
    ],
  },
  "bsw-services": {
    id: "bsw-services",
    name: "BSW Services",
    overviewLabel: "BSW",
    layer: "bsw-services",
    layerLabel: "Basic Software — Services Layer",
    why: "Basic Software provides common software services below the application.",
    description: "Common system functionality for application and AUTOSAR software.",
    simpleExplanation:
      "Services provide common system functionality used by the application and other AUTOSAR software.",
    moduleIds: [
      "os",
      "ecum",
      "bswm",
      "comm",
      "com",
      "pdur",
      "dem",
      "dcm",
      "nvm",
      "dlt",
      "wdgm",
    ],
    detailLines: [
      "For this cabin lamp journey, individual service modules are not on the local I/O path.",
    ],
  },
  "ecu-abstraction": {
    id: "ecu-abstraction",
    name: "ECU Abstraction",
    overviewLabel: "ECU Abstraction",
    layer: "bsw-ecu-abstraction",
    layerLabel: "Basic Software — ECU Abstraction Layer",
    why: "It hides ECU-specific hardware details.",
    description: "Hides ECU-specific hardware details from higher software.",
    simpleExplanation:
      "This layer hides ECU-specific hardware details from higher software. Availability depends on ECU configuration.",
    moduleIds: ["iohwab", "canif", "linif", "memif", "onboard_dev"],
    detailLines: [
      "SWC1",
      " ↓",
      "RTE",
      " ↓",
      "ECU Abstraction",
      " ↓",
      "hardware-specific implementation",
    ],
  },
  mcal: {
    id: "mcal",
    name: "MCAL",
    overviewLabel: "MCAL",
    layer: "bsw-mcal",
    layerLabel: "Basic Software — MCAL",
    why: "It provides access to microcontroller peripherals.",
    description: "Lowest BSW layer with standardized peripheral access.",
    simpleExplanation:
      "MCAL is the lowest AUTOSAR Basic Software layer and provides standardized access to the microcontroller peripherals.",
    moduleIds: [
      "mcu",
      "gpt",
      "wdg",
      "can",
      "lin",
      "spi",
      "fls",
      "dio",
      "adc",
      "pwm",
      "icu",
      "crypto",
    ],
    detailLines: ["Dio", " ↓", "GPIO", " ↓", "Cabin Lamp"],
  },
  microcontroller: {
    id: "microcontroller",
    name: "Microcontroller",
    overviewLabel: "MCU",
    layer: "hardware",
    layerLabel: "Microcontroller",
    why: "This is where software ultimately interacts with physical hardware resources.",
    description: "The ECU microcontroller executing software.",
    simpleExplanation:
      "The microcontroller runs application and BSW code. MCAL is the software layer closest to this hardware.",
    moduleIds: ["cpu", "gpio", "memory", "peripherals"],
    detailLines: ["GPIO", " ↓", "Cabin Lamp"],
  },
  "cabin-lamp": {
    id: "cabin-lamp",
    name: "Cabin Lamp",
    overviewLabel: "Cabin Lamp",
    layer: "physical",
    layerLabel: "Physical Output",
    why: "Physical output actuated by the ECU.",
    description: "Physical cabin lamp controlled by GPIO.",
    simpleExplanation:
      "The cabin lamp is the physical output driven by the microcontroller GPIO pin.",
    moduleIds: ["cabin_lamp"],
  },
};

export function getNodeById(id: SignalPathNodeId): AutosarNode {
  return AUTOSAR_NODES[id];
}

export function getNextNodeId(id: SignalPathNodeId): SignalPathNodeId | null {
  const index = SIGNAL_PATH.indexOf(id);
  if (index < 0 || index >= SIGNAL_PATH.length - 1) return null;
  return SIGNAL_PATH[index + 1];
}

export function getNodeDisplayName(id: SignalPathNodeId): string {
  return AUTOSAR_NODES[id].name;
}

export function getOverviewLabel(id: SignalPathNodeId): string {
  return AUTOSAR_NODES[id].overviewLabel ?? AUTOSAR_NODES[id].name;
}
