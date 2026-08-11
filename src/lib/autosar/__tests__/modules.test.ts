import { describe, expect, it } from "vitest";
import {
  CABIN_LAMP_JOURNEY,
  isModuleInJourney,
  searchModules,
  getModulesForLayer,
  SIMULATION_LAYER_MODULE,
} from "../modules";

describe("module explorer data", () => {
  it("marks Dio as part of cabin lamp journey", () => {
    expect(isModuleInJourney("dio", CABIN_LAMP_JOURNEY)).toBe(true);
  });

  it("does not mark COM as part of cabin lamp journey", () => {
    expect(isModuleInJourney("com", CABIN_LAMP_JOURNEY)).toBe(false);
  });

  it("finds modules by search query", () => {
    const results = searchModules("Dio");
    expect(results.some((r) => r.moduleId === "dio")).toBe(true);
    expect(results[0].layerId).toBe("mcal");
  });

  it("lists BSW service modules for bsw-services layer", () => {
    const modules = getModulesForLayer("bsw-services");
    expect(modules.some((m) => m.id === "com")).toBe(true);
    expect(modules.some((m) => m.id === "os")).toBe(true);
  });

  it("maps simulation layers to primary modules", () => {
    expect(SIMULATION_LAYER_MODULE.mcal).toBe("dio");
    expect(SIMULATION_LAYER_MODULE["ecu-abstraction"]).toBe("iohwab");
  });
});
