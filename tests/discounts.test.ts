
import { describe, it, expect } from "vitest";

import {
  calculateUsageDiscounts,
  calculateCommittedCapacity,
} from "../lib/engine/discounts";

import type { Workload } from "../types/workload";

const workload: Workload = {
  id: "discount-test",
  name: "Support chatbot",
  modelId: "gpt-6.3-astra",
  monthlyRequests: 100000,
  inputTokens: 2000,
  outputTokens: 500,
  taskType: "customer-support",
  qualityRequirement: "medium",
  repeatedPrefixShare: 80,
  batchEligibleShare: 30,
};

describe("TokenWise discount engine", () => {
  it("calculates batch savings correctly", () => {
    const result = calculateUsageDiscounts({
      ...workload,
      repeatedPrefixShare: 0,
    });

    expect(result.batchRequests).toBe(30000);
    expect(result.batchSavings).toBeCloseTo(540);
  });

  it("calculates positive net caching savings", () => {
    const result = calculateUsageDiscounts({
      ...workload,
      batchEligibleShare: 0,
    });

    expect(result.cachingSavings)
      .toBeGreaterThan(0);
  });

  it("does not cache prefixes below minimum size", () => {
    const result = calculateUsageDiscounts({
      ...workload,
      repeatedPrefixShare: 10,
    });

    expect(result.cachingSavings).toBe(0);
  });

  it("prevents double counting of batch and cache discounts", () => {
    const result = calculateUsageDiscounts(workload);

    expect(
      result.batchRequests + result.realtimeRequests
    ).toBe(workload.monthlyRequests);

    expect(result.monthlySavings).toBeCloseTo(
      result.batchSavings + result.cachingSavings
    );

    expect(result.optimizedCost).toBeCloseTo(2423.84);
  });

  it("does not apply caching when all requests use batch", () => {
    const result = calculateUsageDiscounts({
      ...workload,
      batchEligibleShare: 100,
    });

    expect(result.realtimeRequests).toBe(0);
    expect(result.cachingSavings).toBe(0);
    expect(result.optimizedCost).toBeCloseTo(1800);
  });

  it("does not apply unsupported batch rates", () => {
    const result = calculateUsageDiscounts({
      ...workload,
      modelId: "deepseek-flash",
    });

    expect(result.batchSavings).toBe(0);
  });

  it("preserves baseline cost when discounts are disabled", () => {
    const result = calculateUsageDiscounts({
      ...workload,
      repeatedPrefixShare: 0,
      batchEligibleShare: 0,
    });

    expect(result.optimizedCost)
      .toBeCloseTo(result.currentCost);
  });

  it("applies the 20 percent committed capacity discount", () => {
    const result = calculateCommittedCapacity(1000);

    expect(result.monthlySavings).toBeCloseTo(200);
    expect(result.optimizedCost).toBeCloseTo(800);
    expect(result.annualSavings).toBeCloseTo(2400);
  });
});
