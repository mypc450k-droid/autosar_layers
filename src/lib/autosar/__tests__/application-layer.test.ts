import { describe, expect, it } from "vitest";
import {
  APPLICATION_LAYER,
  SWC1_MODEL,
  SENSOR_SWC,
  ACTUATOR_SWC,
  COMPLEX_DRIVER,
  LAMP_CONTROL_INTERFACE,
  getApplicationJourneySteps,
  getTotalApplicationJourneySteps,
  searchApplicationConcepts,
} from "../application-layer-data";
import {
  canStepApplicationJourney,
  getNextApplicationStepIndex,
  isApplicationJourneyComplete,
} from "../application-journey";

describe("application layer data model", () => {
  it("defines application layer metadata", () => {
    expect(APPLICATION_LAYER.title).toBe("Application Layer");
    expect(APPLICATION_LAYER.conceptualLearning).toBe(true);
  });

  it("defines SWC1 software component", () => {
    expect(SWC1_MODEL.id).toBe("swc1");
    expect(SWC1_MODEL.name).toBe("SWC1");
    expect(SWC1_MODEL.purpose).toBe("Cabin Lamp Control");
  });

  it("defines SWC1_Main runnable", () => {
    const runnable = SWC1_MODEL.runnables.find((r) => r.id === "swc1_main");
    expect(runnable?.name).toBe("SWC1_Main");
  });

  it("defines LampRequest and LampCommand signals", () => {
    const request = SWC1_MODEL.signals.find((s) => s.id === "lamp_request");
    const command = SWC1_MODEL.signals.find((s) => s.id === "lamp_command");
    expect(request?.name).toBe("LampRequest");
    expect(command?.name).toBe("LampCommand");
  });

  it("defines ports", () => {
    expect(SWC1_MODEL.ports.length).toBeGreaterThanOrEqual(2);
    expect(SWC1_MODEL.ports.some((p) => p.direction === "R-Port")).toBe(true);
    expect(SWC1_MODEL.ports.some((p) => p.direction === "P-Port")).toBe(true);
  });

  it("defines LampControlInterface", () => {
    expect(LAMP_CONTROL_INTERFACE.name).toBe("LampControlInterface");
    expect(LAMP_CONTROL_INTERFACE.fictionalExample).toBe(true);
  });

  it("defines sensor SW-C model", () => {
    expect(SENSOR_SWC.kind).toBe("sensor");
    expect(SENSOR_SWC.educationalExample).toBe(true);
  });

  it("defines actuator SW-C model", () => {
    expect(ACTUATOR_SWC.kind).toBe("actuator");
    expect(ACTUATOR_SWC.educationalExample).toBe(true);
  });

  it("defines complex driver model", () => {
    expect(COMPLEX_DRIVER.name).toBe("Complex Driver");
    expect(COMPLEX_DRIVER.sourceExamples.length).toBeGreaterThan(0);
  });
});

describe("application journey", () => {
  it("has deterministic eight-step sequence", () => {
    const steps = getApplicationJourneySteps();
    expect(getTotalApplicationJourneySteps()).toBe(8);
    expect(steps[0].title).toContain("Driver");
    expect(steps[steps.length - 1].title).toContain("RTE");
  });

  it("advances one step at a time", () => {
    expect(getNextApplicationStepIndex(-1, false)).toBe(0);
    expect(getNextApplicationStepIndex(0, true)).toBe(1);
    expect(getNextApplicationStepIndex(7, true)).toBeNull();
  });

  it("allows step when lamp is ON at idle journey", () => {
    expect(canStepApplicationJourney(false, -1, "ON", false)).toBe(true);
    expect(canStepApplicationJourney(false, -1, "OFF", false)).toBe(false);
  });

  it("reaches completed state", () => {
    expect(isApplicationJourneyComplete(7)).toBe(true);
    expect(isApplicationJourneyComplete(6)).toBe(false);
  });

  it("reset idle prevents step after completed", () => {
    expect(canStepApplicationJourney(true, 7, "ON", false)).toBe(false);
  });
});

describe("application search", () => {
  it("finds SWC1 and related concepts", () => {
    const results = searchApplicationConcepts("lampcommand");
    expect(results.some((r) => r.label === "LampCommand")).toBe(true);
  });

  it("finds complex driver", () => {
    const results = searchApplicationConcepts("complex driver");
    expect(results.some((r) => r.label === "Complex Driver")).toBe(true);
  });
});
