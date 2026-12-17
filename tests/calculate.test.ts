
import { describe, it, expect } from "vitest";

import {
  calculateTokenCost,
  calculateMonthlyCost,
  calculateAnnualCost,
  calculateTotalMonthlyCost,
  calculateSavings,
} from "../lib/engine/calculate";

import type { Workload } from "../types/workload";

const sampleWorkload: Workload = {
  id: "test-workload",
  name: "Customer support chatbot",
  modelId: "gpt-6.3-astra",
  monthlyRequests: 100000,
  inputTokens: 1500,
  outputTokens: 500,
  taskType: "customer-support",
  qualityRequirement: "medium",
  repeatedPrefixShare: 40,
  batchEligibleShare: 30,
};

describe("TokenWise cost engine", () => {
  it("calculates token costs correctly", () => {
    expect(
      calculateTokenCost(1000000, 1000000, 8, 40)
    ).toBeCloseTo(48);
  });

  it("calculates monthly workload cost", () => {
    expect(
      calculateMonthlyCost(sampleWorkload)
    ).toBeCloseTo(3200);
  });

  it("calculates annual workload cost", () => {
    expect(
      calculateAnnualCost(sampleWorkload)
    ).toBeCloseTo(38400);
  });

  it("calculates the cost of multiple workloads", () => {
    expect(
      calculateTotalMonthlyCost([
        sampleWorkload,
        {
          ...sampleWorkload,
          id: "second-workload",
        },
      ])
    ).toBeCloseTo(6400);
  });

  it("handles zero output tokens", () => {
    expect(
      calculateMonthlyCost({
        ...sampleWorkload,
        outputTokens: 0,
      })
    ).toBeCloseTo(1200);
  });

  it("calculates savings correctly", () => {
    const result = calculateSavings(3200, 1600);

    expect(result.monthlySavings).toBe(1600);
    expect(result.annualSavings).toBe(19200);
    expect(result.savingsPercentage).toBe(50);
  });

  it("rejects negative token counts", () => {
    expect(() =>
      calculateMonthlyCost({
        ...sampleWorkload,
        inputTokens: -100,
      })
    ).toThrow();
  });

  it("rejects unknown model IDs", () => {
    expect(() =>
      calculateMonthlyCost({
        ...sampleWorkload,
        modelId: "invalid-model",
      })
    ).toThrow();
  });

  it("rejects unsupported long-context pricing", () => {
    expect(() =>
      calculateMonthlyCost({
        ...sampleWorkload,
        inputTokens: 300000,
      })
    ).toThrow();
  });

  it("avoids division by zero in savings percentage", () => {
    expect(
      calculateSavings(0, 0).savingsPercentage
    ).toBe(0);
  });
});
