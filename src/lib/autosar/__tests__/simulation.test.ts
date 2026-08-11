import { describe, expect, it } from "vitest";
import {
  AUTOSAR_NODES,
  SIGNAL_PATH,
  getNextNodeId,
  getNodeById,
} from "../architecture";
import {
  applyStepDefinition,
  canRunSignal,
  canStepSignal,
  createIdleState,
  getNextStepIndex,
  getNodeExecutionPhase,
  getStepByIndex,
  getStepExecutionDetails,
  getTotalSignalSteps,
  simulationStateToNodeId,
  SIGNAL_DEBUG_STEPS,
  SIMULATION_STEPS,
  getSignalStatus,
} from "../simulation";

describe("architecture data model", () => {
  it("defines the expected signal path order", () => {
    expect(SIGNAL_PATH).toEqual([
      "swc1",
      "rte",
      "bsw-services",
      "ecu-abstraction",
      "mcal",
      "microcontroller",
      "cabin-lamp",
    ]);
  });

  it("defines all path nodes in AUTOSAR_NODES", () => {
    SIGNAL_PATH.forEach((id) => {
      expect(AUTOSAR_NODES[id]).toBeDefined();
      expect(getNodeById(id).id).toBe(id);
    });
  });

  it("chains nodes through getNextNodeId", () => {
    expect(getNextNodeId("swc1")).toBe("rte");
    expect(getNextNodeId("cabin-lamp")).toBeNull();
  });
});

describe("simulation engine", () => {
  it("allows run only when request is ON, idle, and not auto running", () => {
    expect(canRunSignal("ON", "idle", false)).toBe(true);
    expect(canRunSignal("OFF", "idle", false)).toBe(false);
    expect(canRunSignal("ON", "at_rte", false)).toBe(false);
    expect(canRunSignal("ON", "completed", false)).toBe(false);
    expect(canRunSignal("ON", "idle", true)).toBe(false);
  });

  it("maps simulation states to architecture nodes", () => {
    expect(simulationStateToNodeId("at_swc")).toBe("swc1");
    expect(simulationStateToNodeId("at_rte")).toBe("rte");
    expect(simulationStateToNodeId("at_mcal")).toBe("mcal");
    expect(simulationStateToNodeId("completed")).toBe("cabin-lamp");
    expect(simulationStateToNodeId("idle")).toBeNull();
  });

  it("defines seven canonical debug steps ending at cabin lamp", () => {
    expect(SIMULATION_STEPS.length).toBe(7);
    expect(getTotalSignalSteps()).toBe(7);
    const last = SIMULATION_STEPS[SIMULATION_STEPS.length - 1];
    expect(last.state).toBe("completed");
    expect(last.nodeId).toBe("cabin-lamp");
    expect(last.trace.message).toBe("Cabin Lamp = ON");
  });

  it("provides signal status during active simulation", () => {
    const status = getSignalStatus("at_rte", "ON", 1);
    expect(status).toMatchObject({
      currentComponent: "RTE",
      signal: "LampCommand",
      value: "ON",
      direction: "DOWN",
      next: "BSW Services",
    });
  });
});

describe("step debugger", () => {
  it("starts in idle state", () => {
    const idle = createIdleState();
    expect(idle.simulationState).toBe("idle");
    expect(idle.stepIndex).toBe(-1);
    expect(idle.traceEvents).toEqual([]);
    expect(idle.lampRequest).toBe("OFF");
    expect(idle.lampCommand).toBe("OFF");
  });

  it("step from idle moves to first step", () => {
    expect(getNextStepIndex(-1, "idle")).toBe(0);
    const first = getStepByIndex(0);
    expect(first?.nodeId).toBe("swc1");
    expect(first?.state).toBe("at_swc");
  });

  it("advances exactly one step per next index", () => {
    for (let i = 0; i < SIGNAL_DEBUG_STEPS.length - 1; i++) {
      expect(getNextStepIndex(i, SIGNAL_DEBUG_STEPS[i].state)).toBe(i + 1);
    }
  });

  it("reaches completed after all steps", () => {
    const lastIndex = SIGNAL_DEBUG_STEPS.length - 1;
    const last = getStepByIndex(lastIndex);
    expect(last?.state).toBe("completed");
    expect(getNextStepIndex(lastIndex, "completed")).toBeNull();
  });

  it("does not step after completed", () => {
    expect(canStepSignal("ON", "completed", 6, false)).toBe(false);
    expect(getNextStepIndex(6, "completed")).toBeNull();
  });

  it("reset idle state clears execution", () => {
    const idle = createIdleState();
    expect(idle.currentNodeId).toBeNull();
    expect(idle.cabinLampOn).toBe(false);
  });

  it("current step matches node id", () => {
    SIGNAL_DEBUG_STEPS.forEach((step, index) => {
      const applied = applyStepDefinition(step);
      expect(applied.currentNodeId).toBe(step.nodeId);
      expect(applied.simulationState).toBe(step.state);
      const details = getStepExecutionDetails(index, "ON");
      expect(details?.title).toBe(step.title);
    });
  });

  it("step count matches total steps", () => {
    expect(SIGNAL_DEBUG_STEPS.length).toBe(7);
    const details = getStepExecutionDetails(2, "ON");
    expect(details?.stepNumber).toBe(3);
    expect(details?.totalSteps).toBe(7);
  });

  it("adds one trace event per applied step", () => {
    const step = getStepByIndex(0)!;
    const result = applyStepDefinition(step);
    expect(result.trace).toEqual(step.trace);
  });

  it("AUTO and STEP share the same state sequence", () => {
    const states = SIGNAL_DEBUG_STEPS.map((s) => s.state);
    expect(states).toEqual([
      "at_swc",
      "at_rte",
      "at_services",
      "at_ecu_abstraction",
      "at_mcal",
      "at_microcontroller",
      "completed",
    ]);
  });

  it("marks node execution phases during stepping", () => {
    expect(getNodeExecutionPhase("swc1", 0, "at_swc")).toBe("current");
    expect(getNodeExecutionPhase("rte", 0, "at_swc")).toBe("pending");
    expect(getNodeExecutionPhase("swc1", 1, "at_rte")).toBe("completed");
    expect(getNodeExecutionPhase("rte", 1, "at_rte")).toBe("current");
  });

  it("allows step when lamp is ON and idle", () => {
    expect(canStepSignal("ON", "idle", -1, false)).toBe(true);
    expect(canStepSignal("OFF", "idle", -1, false)).toBe(false);
  });

  it("disables step while auto running", () => {
    expect(canStepSignal("ON", "at_rte", 1, true)).toBe(false);
  });
});
