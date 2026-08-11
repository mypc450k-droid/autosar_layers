import { describe, expect, it } from "vitest";
import {
  AUTOSAR_NODES,
  SIGNAL_PATH,
  getNextNodeId,
  getNodeById,
} from "../architecture";
import {
  canRunSignal,
  simulationStateToNodeId,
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
  it("allows run only when request is ON and state is idle", () => {
    expect(canRunSignal("ON", "idle")).toBe(true);
    expect(canRunSignal("OFF", "idle")).toBe(false);
    expect(canRunSignal("ON", "at_rte")).toBe(false);
    expect(canRunSignal("ON", "completed")).toBe(false);
  });

  it("maps simulation states to architecture nodes", () => {
    expect(simulationStateToNodeId("at_swc")).toBe("swc1");
    expect(simulationStateToNodeId("at_rte")).toBe("rte");
    expect(simulationStateToNodeId("at_mcal")).toBe("mcal");
    expect(simulationStateToNodeId("completed")).toBe("cabin-lamp");
    expect(simulationStateToNodeId("idle")).toBeNull();
  });

  it("defines trace steps ending at cabin lamp", () => {
    expect(SIMULATION_STEPS.length).toBe(9);
    const last = SIMULATION_STEPS[SIMULATION_STEPS.length - 1];
    expect(last.state).toBe("completed");
    expect(last.nodeId).toBe("cabin-lamp");
    expect(last.trace.message).toBe("Cabin Lamp = ON");
  });

  it("provides signal status during active simulation", () => {
    const status = getSignalStatus("at_rte", "ON");
    expect(status).toMatchObject({
      currentComponent: "RTE",
      signal: "LampCommand",
      value: "ON",
      direction: "DOWN",
      next: "BSW Services",
    });
  });
});
