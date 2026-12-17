
import { MODELS } from "../../data/models";

import {
  MODEL_CAPABILITIES,
  getTaskQuality,
  meetsQualityRequirement,
} from "../../data/model-capabilities";

import { calculateMonthlyCost } from "./calculate";

import type {
  AIModel,
  Workload,
  QualityTier,
} from "../../types/workload";

export interface ModelRecommendation {
  model: AIModel;
  quality: QualityTier;
  monthlyCost: number;
  monthlySavings: number;
  savingsPercentage: number;
  reason: string;
  source: string;
}

// Conservative application limits for initial
// cross-model recommendations, not provider limits.
const MAX_RECOMMENDATION_TOKENS = 32768;
const MAX_OUTPUT_TOKENS = 8192;

export function recommendModels(
  workload: Workload,
  limit = 3
): ModelRecommendation[] {
  const currentCost = calculateMonthlyCost(workload);

  if (
    workload.inputTokens + workload.outputTokens >
      MAX_RECOMMENDATION_TOKENS ||
    workload.outputTokens > MAX_OUTPUT_TOKENS
  ) {
    return [];
  }

  const recommendations: ModelRecommendation[] = [];

  for (const model of MODELS) {
    if (model.id === workload.modelId) {
      continue;
    }

    if (
      !meetsQualityRequirement(
        model.id,
        workload.taskType,
        workload.qualityRequirement
      )
    ) {
      continue;
    }

    const quality = getTaskQuality(
      model.id,
      workload.taskType
    );

    if (!quality) continue;

    const monthlyCost = calculateMonthlyCost({
      ...workload,
      modelId: model.id,
    });

    const monthlySavings = currentCost - monthlyCost;

    if (monthlySavings <= 0) {
      continue;
    }

    recommendations.push({
      model,
      quality,
      monthlyCost,
      monthlySavings,
      savingsPercentage:
        currentCost > 0
          ? (monthlySavings / currentCost) * 100
          : 0,
      reason:
        `${model.name} meets the estimated ${workload.qualityRequirement} quality requirement for ${workload.taskType}. Validate on representative prompts before migrating.`,
      source: MODEL_CAPABILITIES[model.id].source,
    });
  }

  return recommendations
    .sort(
      (a, b) =>
        a.monthlyCost - b.monthlyCost ||
        a.model.id.localeCompare(b.model.id)
    )
    .slice(0, limit);
}
