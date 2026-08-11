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

export const AUTOSAR_NODES: Record<SignalPathNodeId, AutosarNode> = {
  swc1: {
    id: "swc1",
    name: "SWC1",
    layer: "application",
    layerLabel: "Application Layer",
    whatIsIt: "An Application Software Component.",
    whyHere:
      "SWC1 contains application logic. It should not directly depend on specific microcontroller hardware.",
    whatDoesItDo:
      "It decides whether the cabin lamp should be ON or OFF.",
    description: "Application Software Component controlling the cabin lamp.",
    simpleExplanation:
      "SWC1 is our fictional application component. It reads the driver request and decides the lamp command.",
    inputs: ["LampRequest"],
    outputs: ["LampCommand"],
    children: ["SWC1_Main"],
  },
  rte: {
    id: "rte",
    name: "RTE",
    layer: "rte",
    layerLabel: "Runtime Environment",
    description: "Communication bridge between application and BSW.",
    simpleExplanation:
      "The RTE is the communication bridge between the application software and the AUTOSAR Basic Software.",
    detailLines: [
      "For our simulation: SWC1 → RTE → lower AUTOSAR services",
      "SWC1 does NOT directly call the MCAL driver.",
    ],
  },
  "bsw-services": {
    id: "bsw-services",
    name: "BSW Services",
    layer: "bsw-services",
    layerLabel: "Basic Software — Services Layer",
    description: "Common system functionality for application and AUTOSAR software.",
    simpleExplanation:
      "Services provide common system functionality used by the application and other AUTOSAR software.",
    detailLines: [
      "For this first simulation, the internal service modules are represented conceptually.",
    ],
  },
  "ecu-abstraction": {
    id: "ecu-abstraction",
    name: "ECU Abstraction",
    layer: "bsw-ecu-abstraction",
    layerLabel: "Basic Software — ECU Abstraction Layer",
    description: "Hides ECU-specific hardware details from higher software.",
    simpleExplanation:
      "This layer hides ECU-specific hardware details from higher software.",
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
    layer: "bsw-mcal",
    layerLabel: "Basic Software — MCAL",
    description: "Lowest BSW layer with standardized peripheral access.",
    simpleExplanation:
      "MCAL is the lowest AUTOSAR Basic Software layer and provides standardized access to the microcontroller peripherals.",
    children: ["Dio", "GPIO"],
    detailLines: ["MCAL", " └── Dio", "      └── GPIO"],
  },
  microcontroller: {
    id: "microcontroller",
    name: "Microcontroller",
    layer: "hardware",
    layerLabel: "Microcontroller",
    description: "The ECU microcontroller executing software.",
    simpleExplanation:
      "The microcontroller runs application and BSW code. MCAL is the software layer closest to this hardware.",
    children: ["CPU", "GPIO", "Memory", "Peripherals"],
    detailLines: ["GPIO", " ↓", "Cabin Lamp"],
  },
  "cabin-lamp": {
    id: "cabin-lamp",
    name: "Cabin Lamp",
    layer: "physical",
    layerLabel: "Physical Output",
    description: "Physical cabin lamp controlled by GPIO.",
    simpleExplanation:
      "The cabin lamp is the physical output driven by the microcontroller GPIO pin.",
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
