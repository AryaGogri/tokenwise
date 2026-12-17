
import { getModelById } from "../../data/models";

import {
  calculateMonthlyCost,
  calculateTokenCost,
} from "./calculate";

import type {
  AIModel,
  Workload,
} from "../../types/workload";

export const ASSUMED_CACHE_HIT_RATE = 0.8;
export const COMMITTED_CAPACITY_DISCOUNT = 0.2;

interface CachePolicy {
  minimumPrefix: number;
  writeMultiplier: number;
  blockSize: number;
  coldRequests: number;
}

function getCachePolicy(
  model: AIModel
): CachePolicy | undefined {
  if (model.cachedInputPrice === undefined) {
    return undefined;
  }

  switch (model.provider) {
    case "OpenAI":
      return {
        minimumPrefix: 1024,
        writeMultiplier: 1.25,
        blockSize: 1,
        coldRequests: 1,
      };

    case "Anthropic":
      return {
        minimumPrefix: 512,
        writeMultiplier: 1.25,
        blockSize: 1,
        coldRequests: 1,
      };

    case "Google":
      return {
        minimumPrefix: 4096,
        writeMultiplier: 1,
        blockSize: 1,
        coldRequests: 1,
      };

    case "DeepSeek":
      return {
        minimumPrefix: 512,
        writeMultiplier: 1,
        blockSize: 1,
        coldRequests: 2,
      };

    case "Mistral":
      return {
        minimumPrefix: 64,
        writeMultiplier: 1,
        blockSize: 64,
        coldRequests: 1,
      };

    default:
      return undefined;
  }
}

export function calculateUsageDiscounts(
  workload: Workload
) {
  const currentCost = calculateMonthlyCost(workload);

  const model = getModelById(workload.modelId);

  if (!model) {
    throw new Error("Unknown model.");
  }

  // Batch processing
  const supportsBatch =
    model.batchInputPrice !== undefined &&
    model.batchOutputPrice !== undefined;

  let batchRequests = 0;
  let batchSavings = 0;

  if (
    supportsBatch &&
    model.batchInputPrice !== undefined &&
    model.batchOutputPrice !== undefined
  ) {
    const eligibleRequests = Math.floor(
      workload.monthlyRequests *
      (workload.batchEligibleShare / 100)
    );

    const standardBatchCost = calculateTokenCost(
      eligibleRequests * workload.inputTokens,
      eligibleRequests * workload.outputTokens,
      model.inputPrice,
      model.outputPrice
    );

    const discountedBatchCost = calculateTokenCost(
      eligibleRequests * workload.inputTokens,
      eligibleRequests * workload.outputTokens,
      model.batchInputPrice,
      model.batchOutputPrice
    );

    if (discountedBatchCost < standardBatchCost) {
      batchRequests = eligibleRequests;

      batchSavings =
        standardBatchCost - discountedBatchCost;
    }
  }

  // Cache only non-batched requests to avoid
  // counting the same discounted tokens twice.
  const realtimeRequests =
    workload.monthlyRequests - batchRequests;

  const policy = getCachePolicy(model);

  let cachingSavings = 0;
  let cachedTokens = 0;

  if (
    policy &&
    model.cachedInputPrice !== undefined &&
    realtimeRequests > policy.coldRequests
  ) {
    const rawPrefix = Math.floor(
      workload.inputTokens *
      (workload.repeatedPrefixShare / 100)
    );

    const prefixTokens =
      Math.floor(rawPrefix / policy.blockSize) *
      policy.blockSize;

    if (prefixTokens >= policy.minimumPrefix) {
      const hitRequests = Math.min(
        Math.floor(
          realtimeRequests * ASSUMED_CACHE_HIT_RATE
        ),
        realtimeRequests - policy.coldRequests
      );

      const missRequests =
        realtimeRequests - hitRequests;

      const readTokens =
        hitRequests * prefixTokens;

      const writeTokens =
        missRequests * prefixTokens;

      const normalPrefixCost =
        ((readTokens + writeTokens) *
          model.inputPrice) / 1000000;

      const cachedPrefixCost =
        (
          readTokens * model.cachedInputPrice +
          writeTokens *
            model.inputPrice *
            policy.writeMultiplier
        ) / 1000000;

      if (cachedPrefixCost < normalPrefixCost) {
        cachingSavings =
          normalPrefixCost - cachedPrefixCost;

        cachedTokens = readTokens;
      }
    }
  }

  const optimizedCost = Math.max(
    0,
    currentCost - batchSavings - cachingSavings
  );

  return {
    currentCost,
    optimizedCost,
    batchSavings,
    cachingSavings,
    monthlySavings:
      currentCost - optimizedCost,
    batchRequests,
    realtimeRequests,
    cachedTokens,
    assumptions: [
      "Cache hit rate is estimated at 80%.",
      "Batch and cache discounts use separate request groups.",
      "Actual savings depend on provider eligibility and workload behaviour.",
    ],
  };
}

export function calculateCommittedCapacity(
  monthlyCost: number
) {
  if (
    !Number.isFinite(monthlyCost) ||
    monthlyCost < 0
  ) {
    throw new Error("Invalid monthly cost.");
  }

  const savings =
    monthlyCost * COMMITTED_CAPACITY_DISCOUNT;

  return {
    currentCost: monthlyCost,
    monthlySavings: savings,
    optimizedCost: monthlyCost - savings,
    annualSavings: savings * 12,
    discountPercentage: 20,
  };
}
