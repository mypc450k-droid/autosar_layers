import { describe, expect, it } from "vitest";
import {
  RTE_SIMULATION_STEPS,
  getRteSimulationStep,
  getTotalRteSimulationSteps,
} from "../rte-simulation-data";
import {
  applyRteSimulationStep,
  canStepRteSimulation,
  createIdleRteSimulation,
  getRteInspector,
  getRteNextStepIndex,
  getRteNodePhase,
  rteSimulationDoesNotEnterBsw,
} from "../rte-simulation";

describe("rte simulation data", () => {
  it("defines ten RTE simulation steps", () => {
    expect(getTotalRteSimulationSteps()).toBe(10);
    expect(RTE_SIMULATION_STEPS.at(-1)?.nodeId).toBe("bswBoundary");
  });

  it("starts with SWC1 LampCommand ON at step 1", () => {
    const step = getRteSimulationStep(1);
    expect(step?.signal).toBe("LampCommand");
    expect(step?.lampCommand).toBe("ON");
    expect(step?.nodeId).toBe("swc1Entry");
  });

  it("includes educational metadata on each step", () => {
    RTE_SIMULATION_STEPS.forEach((step) => {
      expect(step.educationalSimulation).toBe(true);
      expect(step.trace.message).toBeTruthy();
    });
  });
});

describe("rte simulation engine", () => {
  const idle = createIdleRteSimulation();

  it("starts idle", () => {
    expect(idle.rteState).toBe("IDLE");
    expect(idle.stepIndex).toBe(-1);
    expect(idle.lampCommand).toBe("OFF");
  });

  it("applies SWC1 entry step", () => {
    const step = getRteSimulationStep(1);
    const applied = applyRteSimulationStep(step!);
    expect(applied.lampCommand).toBe("ON");
    expect(applied.rteState).toBe("INPUT_AT_RTE");
  });

  it("tracks node phases during routing", () => {
    expect(getRteNodePhase("pathIdentified", 2)).toBe("current");
    expect(getRteNodePhase("swc1Entry", 5)).toBe("completed");
  });

  it("provides inspector at delivery step", () => {
    const inspector = getRteInspector(7, "ON");
    expect(inspector?.currentLocation).toBe("CabinLampReceiver");
    expect(inspector?.value).toBe("ON");
  });

  it("supports step, pause boundaries via canStep", () => {
    expect(canStepRteSimulation(-1, false, false)).toBe(true);
    expect(canStepRteSimulation(9, false, true)).toBe(false);
    expect(getRteNextStepIndex(8)).toBe(9);
  });

  it("stops at BSW boundary without BSW execution", () => {
    const last = getRteSimulationStep(9);
    expect(last?.rteState).toBe("BSW_BOUNDARY");
    expect(rteSimulationDoesNotEnterBsw(9)).toBe(true);
  });
});
