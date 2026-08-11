import type {
  RteLayerDefinition,
  RteLearningTopic,
  RteSearchEntry,
  RteTopicId,
} from "./types";

export const RTE_LAYER: RteLayerDefinition = {
  id: "rte-layer",
  title: "Runtime Environment (RTE)",
  subtitle: "The communication layer between Application and Basic Software.",
  description:
    "The RTE is the AUTOSAR Runtime Environment. It connects software components and lets them exchange data without knowing each other's implementation details.",
  why:
    "Application SW-Cs should communicate through standardized interfaces — not by calling BSW or hardware directly.",
  conceptualLearning: true,
  vfbRole:
    "Above the RTE, the Virtual Functional Bus (VFB) is the conceptual communication model for SW-Cs.",
  bswBoundary:
    "Below the RTE boundary, communication enters Basic Software — outside this RTE learning simulation.",
};

export const RTE_RESPONSIBILITIES = [
  "Connect sender and receiver ports across SW-Cs",
  "Invoke runnables when data or events arrive",
  "Route intra-ECU and inter-ECU communication (conceptually)",
  "Provide generated APIs such as Rte_Read / Rte_Write (educational examples)",
  "Stay between Application and BSW — RTE is not COM, not PduR, not CAN",
];

export const VFB_VS_RTE = {
  vfb: {
    title: "Virtual Functional Bus (VFB)",
    description:
      "The VFB is the conceptual communication layer in the AUTOSAR software architecture. SW-Cs appear to talk directly to each other through ports and interfaces.",
    note: "Conceptual learning model — simplified for education.",
  },
  rte: {
    title: "Runtime Environment (RTE)",
    description:
      "The RTE is the actual generated runtime that implements VFB communication on an ECU. It is configured and generated from the ECU extract.",
    note: "Generated from configuration — conceptual API examples in this lab.",
  },
};

export const RTE_API_EXAMPLES = [
  {
    name: "Rte_Read_LampRequest",
    type: "Sender-Receiver (read)",
    example: "Rte_Read_LampRequest(&value);",
    note: "Conceptual API example — not normative code.",
  },
  {
    name: "Rte_Write_LampCommand",
    type: "Sender-Receiver (write)",
    example: "Rte_Write_LampCommand(ON);",
    note: "Conceptual API example — educational simulation.",
  },
  {
    name: "Rte_Call_Service",
    type: "Client-Server",
    example: "Rte_Call_<Service>_<Operation>(...);",
    note: "Client-server uses operations, not just data elements.",
  },
];

export const RTE_COMMUNICATION_PATTERNS = [
  {
    id: "sender-receiver",
    title: "Sender-Receiver",
    description:
      "One SW-C sends a data element; another receives it. LampCommand ON from SWC1 is a sender-receiver example in this lab.",
    intraEcu: "Same ECU — RTE routes locally without leaving the microcontroller.",
    interEcu: "Different ECUs — RTE hands off toward BSW/COM (not executed here).",
  },
  {
    id: "client-server",
    title: "Client-Server",
    description:
      "A client SW-C calls an operation; a server SW-C provides the service. RTE invokes the server runnable when called.",
    note: "Educational overview — no client-server simulation in this lab.",
  },
];

export const RTE_BOUNDARY_NOTES = [
  "RTE receives output from Application SW-Cs at provide ports.",
  "RTE delivers input to Application SW-Cs at require ports.",
  "RTE does not implement CAN, LIN, or Ethernet stacks — that is BSW.",
  "RTE is not PduR — PduR routes PDUs in the BSW communication stack.",
  "This simulation stops at the RTE → BSW boundary.",
];

export const LEARNING_TOPICS: RteLearningTopic[] = [
  { id: "what-is-rte", order: 1, title: "What is RTE?", topicId: "what-is-rte" },
  { id: "vfb", order: 2, title: "VFB vs RTE", topicId: "vfb-vs-rte" },
  { id: "generation", order: 3, title: "RTE Generation", topicId: "generation" },
  { id: "api", order: 4, title: "RTE APIs", topicId: "api" },
  { id: "sr", order: 5, title: "Sender-Receiver", topicId: "sender-receiver" },
  { id: "cs", order: 6, title: "Client-Server", topicId: "client-server" },
  { id: "intra", order: 7, title: "Intra-ECU", topicId: "intra-ecu" },
  { id: "inter", order: 8, title: "Inter-ECU", topicId: "inter-ecu" },
  { id: "routing", order: 9, title: "Routing", topicId: "routing" },
  { id: "runnables", order: 10, title: "Runnables", topicId: "runnables" },
  { id: "scheduling", order: 11, title: "Scheduling", topicId: "scheduling" },
  { id: "partitioning", order: 12, title: "Partitioning", topicId: "partitioning" },
  { id: "mode", order: 13, title: "Mode Management", topicId: "mode-management" },
  { id: "transformers", order: 14, title: "Transformers", topicId: "transformers" },
  { id: "boundaries", order: 15, title: "Boundaries", topicId: "boundaries" },
  { id: "rte-bsw", order: 16, title: "RTE vs BSW", topicId: "rte-vs-bsw" },
  { id: "rte-pdur", order: 17, title: "RTE vs PduR", topicId: "rte-vs-pdur" },
  { id: "communication", order: 18, title: "Communication Overview", topicId: "communication" },
  { id: "overview-topic", order: 19, title: "RTE Overview", topicId: "overview" },
  { id: "simulation", order: 20, title: "RTE Simulation", topicId: "simulation" },
];

export const RTE_SEARCH_ENTRIES: RteSearchEntry[] = [
  { id: "rte", label: "RTE", topicId: "what-is-rte", keywords: ["rte", "runtime environment"] },
  { id: "vfb", label: "Virtual Functional Bus", topicId: "vfb-vs-rte", keywords: ["vfb", "virtual functional bus"] },
  { id: "rte_read", label: "Rte_Read", topicId: "api", keywords: ["rte_read", "read api"] },
  { id: "rte_write", label: "Rte_Write", topicId: "api", keywords: ["rte_write", "write api"] },
  { id: "sender_receiver", label: "Sender-Receiver", topicId: "sender-receiver", keywords: ["sender", "receiver", "sender-receiver"] },
  { id: "client_server", label: "Client-Server", topicId: "client-server", keywords: ["client", "server", "client-server"] },
  { id: "intra_ecu", label: "Intra-ECU", topicId: "intra-ecu", keywords: ["intra", "intra-ecu", "local"] },
  { id: "inter_ecu", label: "Inter-ECU", topicId: "inter-ecu", keywords: ["inter", "inter-ecu", "network"] },
  { id: "routing", label: "RTE Routing", topicId: "routing", keywords: ["routing", "route"] },
  { id: "partitioning", label: "Partitioning", topicId: "partitioning", keywords: ["partition", "partitioning"] },
  { id: "transformer", label: "Transformer", topicId: "transformers", keywords: ["transformer", "transform"] },
  { id: "pdur", label: "PduR", topicId: "rte-vs-pdur", keywords: ["pdur", "pdu router"] },
  { id: "rte_simulation", label: "RTE Simulation", topicId: "simulation", keywords: ["rte simulation", "simulate rte"] },
];

export function getRteLayer(): RteLayerDefinition {
  return RTE_LAYER;
}

export function getRteLearningTopics(): RteLearningTopic[] {
  return LEARNING_TOPICS;
}

export function searchRteConcepts(query: string): RteSearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  return RTE_SEARCH_ENTRIES.filter(
    (entry) =>
      entry.label.toLowerCase().includes(q) ||
      entry.keywords.some((k) => k.includes(q))
  );
}

export function getRteTopicContent(topicId: RteTopicId): { title: string; body: string } {
  const map: Record<RteTopicId, { title: string; body: string }> = {
    overview: {
      title: "RTE Overview",
      body: RTE_LAYER.description + " " + RTE_LAYER.why,
    },
    "what-is-rte": {
      title: "What is RTE?",
      body: RTE_LAYER.description,
    },
    "vfb-vs-rte": {
      title: "VFB vs RTE",
      body: VFB_VS_RTE.vfb.description + " " + VFB_VS_RTE.rte.description,
    },
    generation: {
      title: "RTE Generation",
      body:
        "The RTE is generated from the ECU configuration (ECU extract). Tools map ports, interfaces, and runnables to concrete APIs and routing tables.",
    },
    api: {
      title: "RTE APIs",
      body: "RTE provides generated read/write and call APIs. Examples in this lab are conceptual — simplified learning model.",
    },
    "sender-receiver": {
      title: "Sender-Receiver",
      body: RTE_COMMUNICATION_PATTERNS[0].description,
    },
    "client-server": {
      title: "Client-Server",
      body: RTE_COMMUNICATION_PATTERNS[1].description,
    },
    "intra-ecu": {
      title: "Intra-ECU Communication",
      body: "When sender and receiver are on the same ECU, RTE routes data locally inside the microcontroller.",
    },
    "inter-ecu": {
      title: "Inter-ECU Communication",
      body: "When endpoints are on different ECUs, RTE passes data toward BSW communication stacks — not simulated in this lab.",
    },
    routing: {
      title: "Routing",
      body: "RTE uses configuration to determine how a signal travels from a provide port to a require port.",
    },
    runnables: {
      title: "Runnables",
      body: "RTE can trigger runnables when new data arrives or when a client-server operation is invoked.",
    },
    scheduling: {
      title: "Scheduling",
      body: "RTE cooperates with the OS to schedule runnable execution — educational overview in this lab.",
    },
    partitioning: {
      title: "Partitioning",
      body: "AUTOSAR supports partitioning for safety and isolation. RTE respects partition boundaries in configured systems.",
    },
    "mode-management": {
      title: "Mode Management",
      body: "Mode switches can affect which communication paths are active — conceptual topic for advanced learners.",
    },
    transformers: {
      title: "Transformers",
      body: "Data transformers can convert signal representation between sender and receiver — simplified learning mention.",
    },
    boundaries: {
      title: "Boundaries",
      body: RTE_BOUNDARY_NOTES.join(" "),
    },
    "rte-vs-bsw": {
      title: "RTE vs BSW",
      body: "RTE sits above BSW. COM, PduR, CAN, and MCAL are BSW — not RTE.",
    },
    "rte-vs-pdur": {
      title: "RTE vs PduR",
      body: "PduR routes protocol data units in the communication stack. RTE routes SW-C port communication — different layers.",
    },
    communication: {
      title: "Communication Overview",
      body: "RTE implements the communication specified in the VFB for each ECU.",
    },
    simulation: {
      title: "RTE Simulation",
      body: "Use the Simulate tab to watch LampCommand = ON travel through the RTE after Application Layer output.",
    },
  };
  return map[topicId] ?? map.overview;
}
