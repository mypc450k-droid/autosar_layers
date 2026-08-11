import type { AutosarModule, AutosarModuleId, JourneyId, SignalPathNodeId } from "./types";

export const CABIN_LAMP_JOURNEY: JourneyId = "cabin-lamp-local-io";

export const AUTOSAR_MODULES: Record<AutosarModuleId, AutosarModule> = {
  swc1: {
    id: "swc1",
    name: "SWC1",
    parentLayerId: "swc1",
    category: "Application Software Component",
    role: "Contains vehicle-function logic for the cabin lamp.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
  },
  swc1_main: {
    id: "swc1_main",
    name: "SWC1_Main",
    parentLayerId: "swc1",
    category: "Runnable",
    role: "Periodic runnable that reads LampRequest and writes LampCommand.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
  },
  rte: {
    id: "rte",
    name: "RTE",
    parentLayerId: "rte",
    category: "Runtime Environment",
    role: "Communication bridge between application software and BSW.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
    interfaces: ["Rte_Write_LampCommand()"],
    conceptualApi: true,
  },
  os: {
    id: "os",
    name: "OS",
    parentLayerId: "bsw-services",
    category: "System Services",
    role: "Provides operating system services such as scheduling and synchronization.",
    participatesInJourneys: [],
  },
  ecum: {
    id: "ecum",
    name: "EcuM",
    parentLayerId: "bsw-services",
    category: "System Services",
    role: "Manages ECU state transitions such as startup and shutdown.",
    participatesInJourneys: [],
  },
  bswm: {
    id: "bswm",
    name: "BswM",
    parentLayerId: "bsw-services",
    category: "System Services",
    role: "Coordinates mode and rule-based actions across BSW modules.",
    participatesInJourneys: [],
  },
  comm: {
    id: "comm",
    name: "ComM",
    parentLayerId: "bsw-services",
    category: "System Services",
    role: "Manages communication modes for bus networks.",
    participatesInJourneys: [],
  },
  com: {
    id: "com",
    name: "COM",
    parentLayerId: "bsw-services",
    category: "Communication Services",
    role: "Provides communication services for signals and I-PDUs.",
    participatesInJourneys: [],
    nextJourney: "can-communication",
    nextJourneyLabel: "CAN Communication",
  },
  pdur: {
    id: "pdur",
    name: "PduR",
    parentLayerId: "bsw-services",
    category: "Communication Services",
    role: "Routes protocol data units between communication modules.",
    participatesInJourneys: [],
    nextJourney: "can-communication",
    nextJourneyLabel: "CAN Communication",
  },
  dem: {
    id: "dem",
    name: "DEM",
    parentLayerId: "bsw-services",
    category: "Diagnostics",
    role: "Stores and manages diagnostic event memory.",
    participatesInJourneys: [],
  },
  dcm: {
    id: "dcm",
    name: "DCM",
    parentLayerId: "bsw-services",
    category: "Diagnostics",
    role: "Handles diagnostic communication requests and responses.",
    participatesInJourneys: [],
  },
  nvm: {
    id: "nvm",
    name: "NvM",
    parentLayerId: "bsw-services",
    category: "Memory Services",
    role: "Provides non-volatile data storage services.",
    participatesInJourneys: [],
  },
  dlt: {
    id: "dlt",
    name: "DLT",
    parentLayerId: "bsw-services",
    category: "Logging",
    role: "Provides logging and trace message services.",
    participatesInJourneys: [],
  },
  wdgm: {
    id: "wdgm",
    name: "WdgM",
    parentLayerId: "bsw-services",
    category: "Watchdog / Supervision",
    role: "Supervises alive entities and triggers watchdog handling.",
    participatesInJourneys: [],
  },
  iohwab: {
    id: "iohwab",
    name: "IoHwAb",
    parentLayerId: "ecu-abstraction",
    category: "I/O Hardware Abstraction",
    role: "Abstracts I/O hardware for application and BSW access.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
  },
  canif: {
    id: "canif",
    name: "CanIf",
    parentLayerId: "ecu-abstraction",
    category: "Communication Hardware Abstraction",
    role: "Provides uniform access to CAN controller hardware.",
    participatesInJourneys: [],
    nextJourney: "can-communication",
    nextJourneyLabel: "CAN Communication",
  },
  linif: {
    id: "linif",
    name: "LinIf",
    parentLayerId: "ecu-abstraction",
    category: "Communication Hardware Abstraction",
    role: "Provides uniform access to LIN controller hardware.",
    participatesInJourneys: [],
  },
  memif: {
    id: "memif",
    name: "MemIf",
    parentLayerId: "ecu-abstraction",
    category: "Memory Hardware Abstraction",
    role: "Abstracts memory device access for upper memory services.",
    participatesInJourneys: [],
  },
  onboard_dev: {
    id: "onboard_dev",
    name: "Onboard Device Abstraction",
    parentLayerId: "ecu-abstraction",
    category: "Onboard Device Abstraction",
    role: "Abstracts onboard devices such as sensors and actuators.",
    participatesInJourneys: [],
  },
  mcu: {
    id: "mcu",
    name: "Mcu",
    parentLayerId: "mcal",
    category: "Microcontroller Drivers",
    role: "Provides microcontroller initialization and control services.",
    participatesInJourneys: [],
  },
  gpt: {
    id: "gpt",
    name: "Gpt",
    parentLayerId: "mcal",
    category: "Microcontroller Drivers",
    role: "Provides general-purpose timer services.",
    participatesInJourneys: [],
  },
  wdg: {
    id: "wdg",
    name: "Wdg",
    parentLayerId: "mcal",
    category: "Microcontroller Drivers",
    role: "Provides watchdog timer hardware access.",
    participatesInJourneys: [],
  },
  can: {
    id: "can",
    name: "Can",
    parentLayerId: "mcal",
    category: "Communication Drivers",
    role: "Provides CAN controller driver services.",
    participatesInJourneys: [],
    nextJourney: "can-communication",
    nextJourneyLabel: "CAN Communication",
  },
  lin: {
    id: "lin",
    name: "Lin",
    parentLayerId: "mcal",
    category: "Communication Drivers",
    role: "Provides LIN controller driver services.",
    participatesInJourneys: [],
  },
  spi: {
    id: "spi",
    name: "Spi",
    parentLayerId: "mcal",
    category: "Communication Drivers",
    role: "Provides SPI bus driver services.",
    participatesInJourneys: [],
  },
  fls: {
    id: "fls",
    name: "Fls",
    parentLayerId: "mcal",
    category: "Memory Drivers",
    role: "Provides flash memory driver services.",
    participatesInJourneys: [],
  },
  dio: {
    id: "dio",
    name: "Dio",
    parentLayerId: "mcal",
    category: "I/O Drivers",
    role: "Provides access to digital I/O functionality.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
  },
  adc: {
    id: "adc",
    name: "Adc",
    parentLayerId: "mcal",
    category: "I/O Drivers",
    role: "Provides analog-to-digital conversion driver services.",
    participatesInJourneys: [],
  },
  pwm: {
    id: "pwm",
    name: "Pwm",
    parentLayerId: "mcal",
    category: "I/O Drivers",
    role: "Provides pulse-width modulation driver services.",
    participatesInJourneys: [],
  },
  icu: {
    id: "icu",
    name: "Icu",
    parentLayerId: "mcal",
    category: "I/O Drivers",
    role: "Provides input capture unit driver services.",
    participatesInJourneys: [],
  },
  crypto: {
    id: "crypto",
    name: "Crypto",
    parentLayerId: "mcal",
    category: "Crypto Drivers",
    role: "Provides cryptographic hardware driver services.",
    participatesInJourneys: [],
  },
  gpio: {
    id: "gpio",
    name: "GPIO",
    parentLayerId: "microcontroller",
    category: "Hardware Resource",
    role: "General-purpose I/O pin driving the cabin lamp output.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
  },
  cpu: {
    id: "cpu",
    name: "CPU",
    parentLayerId: "microcontroller",
    category: "Hardware Resource",
    role: "Executes application and BSW software.",
    participatesInJourneys: [],
  },
  memory: {
    id: "memory",
    name: "Memory",
    parentLayerId: "microcontroller",
    category: "Hardware Resource",
    role: "Stores program and data for the ECU.",
    participatesInJourneys: [],
  },
  peripherals: {
    id: "peripherals",
    name: "Peripherals",
    parentLayerId: "microcontroller",
    category: "Hardware Resource",
    role: "On-chip peripheral blocks accessed via MCAL.",
    participatesInJourneys: [],
  },
  cabin_lamp: {
    id: "cabin_lamp",
    name: "Cabin Lamp",
    parentLayerId: "cabin-lamp",
    category: "Physical Output",
    role: "Physical lamp actuated by GPIO.",
    participatesInJourneys: [CABIN_LAMP_JOURNEY],
  },
};

/** Primary module highlighted when simulation visits a layer node */
export const SIMULATION_LAYER_MODULE: Partial<
  Record<SignalPathNodeId, AutosarModuleId>
> = {
  swc1: "swc1_main",
  rte: "rte",
  "ecu-abstraction": "iohwab",
  mcal: "dio",
  microcontroller: "gpio",
  "cabin-lamp": "cabin_lamp",
};

export function getModuleById(id: AutosarModuleId): AutosarModule {
  return AUTOSAR_MODULES[id];
}

export function isModuleInJourney(
  moduleId: AutosarModuleId,
  journey: JourneyId
): boolean {
  return AUTOSAR_MODULES[moduleId]?.participatesInJourneys.includes(journey) ?? false;
}

export function getModulesForLayer(layerId: SignalPathNodeId): AutosarModule[] {
  return Object.values(AUTOSAR_MODULES).filter(
    (m) => m.parentLayerId === layerId
  );
}

export function getModulesByCategory(layerId: SignalPathNodeId): Record<string, AutosarModule[]> {
  const modules = getModulesForLayer(layerId);
  const grouped: Record<string, AutosarModule[]> = {};
  for (const mod of modules) {
    if (!grouped[mod.category]) grouped[mod.category] = [];
    grouped[mod.category].push(mod);
  }
  return grouped;
}

export function searchModules(query: string): Array<{
  moduleId: AutosarModuleId;
  layerId: SignalPathNodeId;
  module: AutosarModule;
}> {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return Object.values(AUTOSAR_MODULES)
    .filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    )
    .map((module) => ({
      moduleId: module.id,
      layerId: module.parentLayerId,
      module,
    }));
}

export function getActiveModulesForSimulation(
  currentNodeId: SignalPathNodeId | null,
  simulationState: string
): AutosarModuleId[] {
  if (!currentNodeId || simulationState === "idle") return [];

  const primary = SIMULATION_LAYER_MODULE[currentNodeId];
  const active: AutosarModuleId[] = [];

  if (primary) active.push(primary);

  if (currentNodeId === "mcal" && simulationState !== "idle") {
    if (!active.includes("dio")) active.push("dio");
  }
  if (currentNodeId === "microcontroller" && simulationState !== "idle") {
    if (!active.includes("gpio")) active.push("gpio");
  }
  if (currentNodeId === "swc1") {
    active.push("swc1");
  }

  return active;
}
