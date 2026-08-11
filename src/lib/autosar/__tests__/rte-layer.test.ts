import { describe, expect, it } from "vitest";
import {
  LEARNING_TOPICS,
  RTE_LAYER,
  RTE_RESPONSIBILITIES,
  searchRteConcepts,
} from "../rte-layer-data";

describe("rte layer data", () => {
  it("defines RTE layer metadata", () => {
    expect(RTE_LAYER.title).toContain("RTE");
    expect(RTE_LAYER.conceptualLearning).toBe(true);
  });

  it("lists RTE responsibilities", () => {
    expect(RTE_RESPONSIBILITIES.length).toBeGreaterThan(3);
    expect(RTE_RESPONSIBILITIES.some((r) => r.includes("PduR"))).toBe(true);
  });

  it("provides twenty learning topics", () => {
    expect(LEARNING_TOPICS.length).toBe(20);
  });

  it("searches RTE concepts", () => {
    const results = searchRteConcepts("sender");
    expect(results.some((r) => r.label.includes("Sender"))).toBe(true);
  });
});
