
import { describe, it, expect } from "vitest";

import {
  optimizeWorkload,
  optimizeWorkloads,
} from "../lib/engine/optimize";

import type { Workload } from "../types/workload";

const workload: Workload = {
  id: "optimization-test",
  name: "Ticket classification",
  modelId: "gpt-6.3-astra",
  monthlyRequests: 100000,
  inputTokens: 2000,
  outputTokens: 500,
  taskType: "classification",
  qualityRequirement: "low",
  repeatedPrefixShare: 80,
  batchEligibleShare: 30,
};

describe("Combined optimization engine", () => {
  it("reduces the estimated workload cost", () => {
    const result = optimizeWorkload(workload);

    expect(result.optimizedMonthlyCost)
      .toBeLessThan(result.currentMonthlyCost);
  });

  it("calculates annual savings correctly", () => {
    const result = optimizeWorkload(workload);

    expect(result.annualSavings)
      .toBeCloseTo(result.monthlySavings * 12);
  });

  it("prevents double counting across savings levers", () => {
    const result = optimizeWorkload(workload);

    const leverTotal = Object.values(
      result.leverSavings
    ).reduce(
      (sum, value) => sum + value,
      0
    );

    expect(leverTotal)
      .toBeCloseTo(result.monthlySavings);
  });

  it("does not combine replacement and routing savings", () => {
    const result = optimizeWorkload(workload);

    expect(
      result.leverSavings.modelReplacement === 0 ||
      result.leverSavings.routing === 0
    ).toBe(true);
  });

  it("calculates a separate routing scenario", () => {
    const result = optimizeWorkload(workload);

    expect(result.routingScenario).not.toBeNull();

    expect(result.routingScenario?.routedRequests)
      .toBe(30000);
  });

  it("calculates committed discounts on remaining costs", () => {
    const result = optimizeWorkload(workload);

    expect(result.leverSavings.committedCapacity)
      .toBeCloseTo(
        result.costBeforeCommittedDiscount * 0.2
      );
  });

  it("combines multiple workloads correctly", () => {
    const single = optimizeWorkload(workload);

    const combined = optimizeWorkloads([
      workload,
      {
        ...workload,
        id: "second-workload",
      },
    ]);

    expect(combined.monthlySavings)
      .toBeCloseTo(single.monthlySavings * 2);

    expect(combined.workloads).toHaveLength(2);
  });

  it("never produces negative optimized costs", () => {
    const result = optimizeWorkload(workload);

    expect(result.optimizedMonthlyCost)
      .toBeGreaterThanOrEqual(0);
  });
});
