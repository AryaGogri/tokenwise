
export type Provider =
  | "OpenAI"
  | "Anthropic"
  | "Google"
  | "Mistral"
  | "DeepSeek"
  | "Hosted Open Models";

export type QualityTier =
  | "low"
  | "medium"
  | "high";

export type TaskType =
  | "classification"
  | "extraction"
  | "summarization"
  | "customer-support"
  | "content-generation"
  | "coding"
  | "reasoning"
  | "translation"
  | "rag-qa"
  | "agentic"
  | "other";

export interface AIModel {
  id: string;
  name: string;
  provider: Provider;
  tier: "flagship" | "mid" | "small";

  // Prices in USD per million tokens
  inputPrice: number;
  outputPrice: number;

  cachedInputPrice?: number;
  batchInputPrice?: number;
  batchOutputPrice?: number;

  sourceUrl: string;
  verifiedAt: string;
}

export interface Workload {
  id: string;
  name: string;
  modelId: string;
  monthlyRequests: number;
  inputTokens: number;
  outputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityTier;
  repeatedPrefixShare: number;
  batchEligibleShare: number;
}

export interface OptimizationOption {
  id: string;
  strategy: string;
  description: string;
  currentCost: number;
  optimizedCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  assumptions: string[];
}

export interface WorkloadResult {
  workloadId: string;
  workloadName: string;
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  options: OptimizationOption[];
}

export interface OptimizationResult {
  currentMonthlyCost: number;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  workloads: WorkloadResult[];
}
