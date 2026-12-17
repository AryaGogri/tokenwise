
import { getModelById } from "../../data/models";
import { workloadSchema, workloadsSchema } from "../validation/workload";
import type { Workload } from "../../types/workload";

const TOKENS_PER_MILLION = 1_000_000;

export function calculateTokenCost(
  inputTokens: number,
  outputTokens: number,
  inputPrice: number,
  outputPrice: number
): number {
  const values = [
    inputTokens,
    outputTokens,
    inputPrice,
    outputPrice,
  ];

  if (
    values.some(
      (value) => !Number.isFinite(value) || value < 0
    )
  ) {
    throw new Error(
      "Token counts and prices must be finite, non-negative numbers."
    );
  }

  return (
    inputTokens * inputPrice +
    outputTokens * outputPrice
  ) / TOKENS_PER_MILLION;
}

export function calculateMonthlyCost(
  workload: Workload
): number {
  const validated = workloadSchema.parse(workload);

  const model = getModelById(validated.modelId);

  if (!model) {
    throw new Error(
      `Unknown model: ${validated.modelId}`
    );
  }

  // Prevent use of short-context rates for
  // requests outside the supported pricing range.
  if (
    model.provider === "OpenAI" &&
    validated.inputTokens > 272_000
  ) {
    throw new Error(
      "Long-context OpenAI pricing is not supported yet."
    );
  }

  if (
    model.id === "claude-haiku-5.5" &&
    validated.inputTokens > 100_000
  ) {
    throw new Error(
      "Claude Haiku long-context pricing is not supported yet."
    );
  }

  const totalInputTokens =
    validated.monthlyRequests * validated.inputTokens;

  const totalOutputTokens =
    validated.monthlyRequests * validated.outputTokens;

  return calculateTokenCost(
    totalInputTokens,
    totalOutputTokens,
    model.inputPrice,
    model.outputPrice
  );
}

export function calculateAnnualCost(
  workload: Workload
): number {
  return calculateMonthlyCost(workload) * 12;
}

export function calculateTotalMonthlyCost(
  workloads: Workload[]
): number {
  const validated = workloadsSchema.parse(workloads);

  return validated.reduce(
    (total, workload) =>
      total + calculateMonthlyCost(workload),
    0
  );
}

export function calculateSavings(
  currentCost: number,
  optimizedCost: number
) {
  if (
    !Number.isFinite(currentCost) ||
    !Number.isFinite(optimizedCost) ||
    currentCost < 0 ||
    optimizedCost < 0
  ) {
    throw new Error("Invalid cost values.");
  }

  const monthlySavings =
    currentCost - optimizedCost;

  const annualSavings =
    monthlySavings * 12;

  const savingsPercentage =
    currentCost > 0
      ? (monthlySavings / currentCost) * 100
      : 0;

  return {
    monthlySavings,
    annualSavings,
    savingsPercentage,
  };
}
