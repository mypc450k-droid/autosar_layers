import type { SwcDefinition } from "./types";

export const SWC1_DEFINITION: SwcDefinition = {
  id: "swc1",
  name: "SWC1",
  type: "Application Software Component",
  description:
    "Fictional application component for the cabin lamp learning example.",
  layer: "Application Layer",
  whyUseComponent:
    "SWC1 contains application functionality while the RTE provides communication between software components and services.",
  whyNotDirectHardware:
    "Application software should not need to know the specific microcontroller implementation.",
  runnables: [
    {
      id: "swc1_main",
      name: "SWC1_Main",
      trigger: "DriverRequest changed",
      inputs: ["LampRequest"],
      outputs: ["LampCommand"],
      processing: "Evaluate driver request",
    },
  ],
  ports: [
    {
      id: "rport_driver_request",
      name: "DriverRequest",
      direction: "R-Port",
      portKind: "receive",
      interfaceId: "lamp_control_interface",
      signalId: "lamp_request",
      educationalSimulation: true,
    },
    {
      id: "pport_lamp_command",
      name: "LampCommand",
      direction: "P-Port",
      portKind: "provide",
      interfaceId: "lamp_control_interface",
      signalId: "lamp_command",
      educationalSimulation: true,
    },
  ],
  interfaces: [
    {
      id: "lamp_control_interface",
      name: "LampControlInterface",
      dataElements: ["LampRequest", "LampCommand"],
      fictionalExample: true,
    },
  ],
  events: ["DriverRequest changed"],
  signals: [
    {
      id: "lamp_request",
      name: "LampRequest",
      type: "Input",
      origin: "Driver",
      destination: "SWC1",
    },
    {
      id: "lamp_command",
      name: "LampCommand",
      type: "Output",
      origin: "SWC1_Main",
      destination: "RTE",
    },
  ],
};

export function getSwc1Definition(): SwcDefinition {
  return SWC1_DEFINITION;
}
