
import { MODELS } from "../../data/models";

import {
  calculateMonthlyCost,
  calculateSavings,
} from "./calculate";

import { recommendModels } from "./recommend";

import {
  calculateUsageDiscounts,
  calculateCommittedCapacity,
} from "./discounts";

import { workloadsSchema } from "../validation/workload";

import type { Workload } from "../../types/workload";

export const ASSUMED_ROUTING_SHARE = 0.3;

interface OptimizationPlan {
  strategy: "keep" | "replace" | "route";
  modelId: string;
  originalModelId: string;
  baseCost: number;
  optimizedCost: number;
  cachingSavings: number;
  batchSavings: number;
  routedRequests: number;
}

function evaluatePlan(
  strategy: OptimizationPlan["strategy"],
  originalModelId: string,
  modelId: string,
  parts: Workload[],
  routedRequests = 0
): OptimizationPlan {
  const results = parts.map(calculateUsageDiscounts);

  return {
    strategy,
    modelId,
    originalModelId,

    baseCost: results.reduce(
      (sum, result) => sum + result.currentCost,
      0
    ),

    optimizedCost: results.reduce(
      (sum, result) => sum + result.optimizedCost,
      0
    ),

    cachingSavings: results.reduce(
      (sum, result) => sum + result.cachingSavings,
      0
    ),

    batchSavings: results.reduce(
      (sum, result) => sum + result.batchSavings,
      0
    ),

    routedRequests,
  };
}

export function optimizeWorkload(
  workload: Workload
) {
  const currentCost = calculateMonthlyCost(workload);

  const candidates = recommendModels(
    workload,
    MODELS.length
  );

  const plans: OptimizationPlan[] = [
    evaluatePlan(
      "keep",
      workload.modelId,
      workload.modelId,
      [workload]
    ),
  ];

  // Full model replacement scenarios.
  for (const candidate of candidates) {
    plans.push(
      evaluatePlan(
        "replace",
        workload.modelId,
        candidate.model.id,
        [
          {
            ...workload,
            modelId: candidate.model.id,
          },
        ]
      )
    );
  }

  // Routing scenarios: 30% of requests to an
  // eligible cheaper small model, 70% unchanged.
  const routedRequests = Math.floor(
    workload.monthlyRequests *
    ASSUMED_ROUTING_SHARE
  );

  const remainingRequests =
    workload.monthlyRequests - routedRequests;

  const routingPlans: OptimizationPlan[] = [];

  if (
    routedRequests > 0 &&
    remainingRequests > 0
  ) {
    for (const candidate of candidates) {
      if (candidate.model.tier !== "small") {
        continue;
      }

      const plan = evaluatePlan(
        "route",
        workload.modelId,
        candidate.model.id,
        [
          {
            ...workload,
            monthlyRequests: remainingRequests,
          },
          {
            ...workload,
            modelId: candidate.model.id,
            monthlyRequests: routedRequests,
          },
        ],
        routedRequests
      );

      routingPlans.push(plan);
      plans.push(plan);
    }
  }

  // Select the cheapest complete scenario.
  // Replacement and routing are alternatives,
  // not cumulative discounts on the same traffic.
  const bestPlan = plans.reduce(
    (best, plan) =>
      plan.optimizedCost < best.optimizedCost
        ? plan
        : best
  );

  const modelSavings = Math.max(
    0,
    currentCost - bestPlan.baseCost
  );

  const committed = calculateCommittedCapacity(
    bestPlan.optimizedCost
  );

  const optimizedMonthlyCost =
    committed.optimizedCost;

  const savings = calculateSavings(
    currentCost,
    optimizedMonthlyCost
  );

  const bestRoutingPlan = routingPlans.reduce<
    OptimizationPlan | undefined
  >(
    (best, plan) =>
      !best || plan.baseCost < best.baseCost
        ? plan
        : best,
    undefined
  );

  return {
    workloadId: workload.id,
    workloadName: workload.name,
    currentModelId: workload.modelId,
    recommendedModelId: bestPlan.modelId,

    strategy: bestPlan.strategy,

    currentMonthlyCost: currentCost,

    costBeforeCommittedDiscount:
      bestPlan.optimizedCost,

    optimizedMonthlyCost,

    monthlySavings: savings.monthlySavings,
    annualSavings: savings.annualSavings,
    savingsPercentage: savings.savingsPercentage,

    leverSavings: {
      modelReplacement:
        bestPlan.strategy === "replace"
          ? modelSavings
          : 0,

      routing:
        bestPlan.strategy === "route"
          ? modelSavings
          : 0,

      caching: bestPlan.cachingSavings,

      batch: bestPlan.batchSavings,

      committedCapacity:
        committed.monthlySavings,
    },

    routingScenario: bestRoutingPlan
      ? {
          modelId: bestRoutingPlan.modelId,
          routedRequests:
            bestRoutingPlan.routedRequests,
          monthlyCost: bestRoutingPlan.baseCost,
          monthlySavings:
            currentCost - bestRoutingPlan.baseCost,
          routingShare:
            bestRoutingPlan.routedRequests /
            workload.monthlyRequests * 100,
        }
      : null,

    routedRequests: bestPlan.routedRequests,

    alternatives: candidates.slice(0, 3),

    assumptions: [
      "Model quality tiers are estimated from documentation.",
      "Model replacements require evaluation on representative prompts.",
      "Routing assumes 30% of requests are suitable for an eligible smaller model.",
      "Cache hit rate is assumed to be 80%.",
      "Caching and batching use separate request groups.",
      "Committed capacity is a hypothetical 20% discount on remaining spending.",
      "Token volumes are assumed unchanged across models.",
    ],
  };
}

export function optimizeWorkloads(
  workloads: Workload[]
) {
  const validated = workloadsSchema.parse(workloads);

  const results = validated.map(optimizeWorkload);

  const currentMonthlyCost = results.reduce(
    (sum, result) =>
      sum + result.currentMonthlyCost,
    0
  );

  const optimizedMonthlyCost = results.reduce(
    (sum, result) =>
      sum + result.optimizedMonthlyCost,
    0
  );

  const costBeforeCommittedDiscount = results.reduce(
    (sum, result) =>
      sum + result.costBeforeCommittedDiscount,
    0
  );

  const savings = calculateSavings(
    currentMonthlyCost,
    optimizedMonthlyCost
  );

  const leverSavings = results.reduce(
    (total, result) => ({
      modelReplacement:
        total.modelReplacement +
        result.leverSavings.modelReplacement,

      routing:
        total.routing +
        result.leverSavings.routing,

      caching:
        total.caching +
        result.leverSavings.caching,

      batch:
        total.batch +
        result.leverSavings.batch,

      committedCapacity:
        total.committedCapacity +
        result.leverSavings.committedCapacity,
    }),
    {
      modelReplacement: 0,
      routing: 0,
      caching: 0,
      batch: 0,
      committedCapacity: 0,
    }
  );

  return {
    currentMonthlyCost,
    optimizedMonthlyCost,
    costBeforeCommittedDiscount,
    monthlySavings: savings.monthlySavings,
    annualSavings: savings.annualSavings,
    savingsPercentage: savings.savingsPercentage,
    leverSavings,
    workloads: results,
  };
}

export type OptimizationReport =
  ReturnType<typeof optimizeWorkloads>;
