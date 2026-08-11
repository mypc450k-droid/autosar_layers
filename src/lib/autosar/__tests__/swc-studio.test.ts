import { describe, expect, it } from "vitest";
import { getSwc1Definition, SWC1_DEFINITION } from "../swc1-studio-data";
import {
  computeLampCommand,
  getStudioStepsForRequest,
} from "../swc-studio-simulation";

describe("SWC1 studio data model", () => {
  it("defines SWC1 with runnable, ports, and interfaces", () => {
    const swc = getSwc1Definition();
    expect(swc.id).toBe("swc1");
    expect(swc.runnables[0].name).toBe("SWC1_Main");
    expect(swc.ports.length).toBe(2);
    expect(swc.interfaces[0].name).toBe("LampControlInterface");
  });

  it("marks ports as educational simulation", () => {
    expect(SWC1_DEFINITION.ports.every((p) => p.educationalSimulation)).toBe(
      true
    );
  });

  it("computes lamp command from request", () => {
    expect(computeLampCommand("ON")).toBe("ON");
    expect(computeLampCommand("OFF")).toBe("OFF");
  });

  it("generates studio trace steps ending at RTE", () => {
    const steps = getStudioStepsForRequest("ON");
    expect(steps.length).toBe(8);
    const last = steps[steps.length - 1];
    expect(last.location).toBe("rte");
    expect(last.trace.message).toContain("RTE");
  });
});
