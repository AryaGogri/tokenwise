import { describe, expect, it } from "vitest";

import {
  intakeRequestSchema,
  intakeOutputSchema,
} from "../lib/validation/intake";

const validWorkload = {
  name: "Customer Support",
  modelId: "gpt-6.2-sol",
  monthlyRequests: 100000,
  inputTokens: 1500,
  outputTokens: 500,
  taskType: "customer-support",
  qualityRequirement: "medium",
  repeatedPrefixShare: 30,
  batchEligibleShare: 20,
  inferredFields: ["qualityRequirement"],
};

describe("AI intake validation", () => {
  it("accepts a valid description", () => {
    const result = intakeRequestSchema.safeParse({
      description:
        "I use AI for 100000 customer support requests.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an empty description", () => {
    const result = intakeRequestSchema.safeParse({
      description: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects oversized descriptions", () => {
    const result = intakeRequestSchema.safeParse({
      description: "a".repeat(2001),
    });

    expect(result.success).toBe(false);
  });

  it("accepts valid AI-generated workloads", () => {
    const result = intakeOutputSchema.safeParse({
      workloads: [validWorkload],
    });

    expect(result.success).toBe(true);
  });

  it("rejects unsupported AI models", () => {
    const result = intakeOutputSchema.safeParse({
      workloads: [
        {
          ...validWorkload,
          modelId: "fake-model",
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects negative token quantities", () => {
    const result = intakeOutputSchema.safeParse({
      workloads: [
        {
          ...validWorkload,
          inputTokens: -100,
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("allows missing information", () => {
    const result = intakeOutputSchema.safeParse({
      workloads: [
        {
          ...validWorkload,
          monthlyRequests: null,
        },
      ],
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid inferred fields", () => {
    const result = intakeOutputSchema.safeParse({
      workloads: [
        {
          ...validWorkload,
          inferredFields: ["invalidField"],
        },
      ],
    });

    expect(result.success).toBe(false);
  });

  it("rejects more than five workloads", () => {
    const result = intakeOutputSchema.safeParse({
      workloads: Array(6).fill(validWorkload),
    });

    expect(result.success).toBe(false);
  });
});