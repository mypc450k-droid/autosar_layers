import { describe, expect, it } from "vitest";
import {
  APPLICATION_SIMULATION_STEPS,
  getApplicationSimulationStep,
  getTotalApplicationSimulationSteps,
} from "../application-simulation-data";
import {
  applySimulationStep,
  canStepSimulation,
  createIdleApplicationSimulation,
  getApplicationInspector,
  getNextStepIndex,
  getNodePhase,
  simulationDoesNotEnterBsw,
} from "../application-simulation";

describe("application simulation data", () => {
  it("defines eleven application simulation steps", () => {
    expect(getTotalApplicationSimulationSteps()).toBe(11);
    expect(APPLICATION_SIMULATION_STEPS.at(-1)?.nodeId).toBe("rteBoundary");
  });

  it("includes required metadata on each step", () => {
    APPLICATION_SIMULATION_STEPS.forEach((step) => {
      expect(step.id).toBeTruthy();
      expect(step.title).toBeTruthy();
      expect(step.explanation).toBeTruthy();
      expect(step.why).toBeTruthy();
      expect(step.trace.message).toBeTruthy();
    });
  });
});

describe("application simulation engine", () => {
  const idle = createIdleApplicationSimulation();

  it("starts in IDLE state", () => {
    expect(idle.applicationState).toBe("IDLE");
    expect(idle.stepIndex).toBe(-1);
    expect(idle.lampRequest).toBe("OFF");
    expect(idle.lampCommand).toBe("OFF");
  });

  it("driver press sets LampRequest ON at step 2", () => {
    const step = getApplicationSimulationStep(1);
    expect(step?.lampRequest).toBe("ON");
    const applied = applySimulationStep(step!);
    expect(applied.lampRequest).toBe("ON");
  });

  it("R-Port receives LampRequest at step 4", () => {
    const step = getApplicationSimulationStep(3);
    expect(step?.nodeId).toBe("rPort");
    expect(step?.signal).toBe("LampRequest");
  });

  it("SWC1 becomes active during input path", () => {
    expect(getNodePhase("swc1", 3)).toBe("current");
  });

  it("Runnable is triggered at step 5", () => {
    const step = getApplicationSimulationStep(4);
    expect(step?.nodeId).toBe("swc1Main");
    expect(step?.status).toBe("TRIGGERED");
  });

  it("Runnable executes at step 6", () => {
    const step = getApplicationSimulationStep(5);
    expect(step?.nodeId).toBe("swc1Main");
    expect(step?.status).toBe("RUNNING");
  });

  it("application logic generates LampCommand at step 8", () => {
    const step = getApplicationSimulationStep(7);
    expect(step?.lampCommand).toBe("ON");
    expect(step?.signal).toBe("LampCommand");
  });

  it("P-Port provides LampCommand at step 9", () => {
    const step = getApplicationSimulationStep(8);
    expect(step?.nodeId).toBe("pPort");
    expect(step?.signal).toBe("LampCommand");
  });

  it("interface carries LampCommand at step 10", () => {
    const step = getApplicationSimulationStep(9);
    expect(step?.nodeId).toBe("interface");
  });

  it("simulation ends at RTE boundary", () => {
    const last = getApplicationSimulationStep(10);
    expect(last?.nodeId).toBe("rteBoundary");
    expect(last?.applicationState).toBe("COMPLETE");
    expect(simulationDoesNotEnterBsw(10)).toBe(true);
  });

  it("does not enter BSW layers", () => {
    APPLICATION_SIMULATION_STEPS.forEach((_, i) => {
      const step = getApplicationSimulationStep(i)!;
      expect(step.nodeId).not.toMatch(/bsw|mcal|mcu/i);
    });
  });

  it("step advances exactly one index", () => {
    expect(getNextStepIndex(-1)).toBe(0);
    expect(getNextStepIndex(0)).toBe(1);
    expect(getNextStepIndex(9)).toBe(10);
    expect(getNextStepIndex(10)).toBeNull();
  });

  it("cannot step when complete or playing", () => {
    expect(canStepSimulation(10, false, true)).toBe(false);
    expect(canStepSimulation(5, true, false)).toBe(false);
  });

  it("inspector reflects current step signal and value", () => {
    const inspector = getApplicationInspector(3, "ON", "OFF");
    expect(inspector?.signal).toBe("LampRequest");
    expect(inspector?.value).toBe("ON");
    expect(inspector?.currentLocation).toBe("R-Port");
  });

  it("reset idle state is deterministic", () => {
    const reset = createIdleApplicationSimulation();
    expect(reset.traceEvents).toEqual([]);
    expect(reset.driverPressed).toBe(false);
  });
});
