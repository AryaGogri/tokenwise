
import { describe, it, expect } from "vitest";

import { recommendModels } from "../lib/engine/recommend";

import {
  QUALITY_RANK,
} from "../data/model-capabilities";

import type { Workload } from "../types/workload";

const workload: Workload = {
  id: "recommendation-test",
  name: "Classification workload",
  modelId: "gpt-6.3-astra",
  monthlyRequests: 100000,
  inputTokens: 1500,
  outputTokens: 500,
  taskType: "classification",
  qualityRequirement: "low",
  repeatedPrefixShare: 40,
  batchEligibleShare: 30,
};

describe("Model recommendation engine", () => {
  it("returns cheaper alternatives", () => {
    const results = recommendModels(workload);

    expect(results.length).toBeGreaterThan(0);

    expect(
      results.every((r) => r.monthlySavings > 0)
    ).toBe(true);
  });

  it("respects the minimum quality requirement", () => {
    const results = recommendModels({
      ...workload,
      qualityRequirement: "medium",
    });

    expect(results.length).toBeGreaterThan(0);

    expect(
      results.every(
        (r) => QUALITY_RANK[r.quality] >= 2
      )
    ).toBe(true);
  });

  it("does not return low-quality frontier alternatives", () => {
    const results = recommendModels({
      ...workload,
      taskType: "coding",
      qualityRequirement: "high",
    });

    expect(
      results.every((r) => r.quality === "high")
    ).toBe(true);
  });

  it("returns at most three alternatives", () => {
    expect(
      recommendModels(workload).length
    ).toBeLessThanOrEqual(3);
  });

  it("rejects tasks without capability evidence", () => {
    expect(
      recommendModels({
        ...workload,
        taskType: "other",
      })
    ).toEqual([]);
  });

  it("avoids recommendations outside its context policy", () => {
    expect(
      recommendModels({
        ...workload,
        inputTokens: 40000,
      })
    ).toEqual([]);
  });
});
