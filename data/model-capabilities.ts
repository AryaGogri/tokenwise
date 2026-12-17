
import type {
  TaskType,
  QualityTier,
} from "../types/workload";

const SIMPLE: TaskType[] = [
  "classification",
  "extraction",
];

const GENERAL: TaskType[] = [
  "summarization",
  "customer-support",
  "content-generation",
  "translation",
  "rag-qa",
];

const COMPLEX: TaskType[] = [
  "coding",
  "reasoning",
  "agentic",
];

interface ModelCapability {
  high: TaskType[];
  medium: TaskType[];
  low: TaskType[];
  source: string;
}

const OPENAI =
  "https://developers.openai.com/api/docs/guides/model-selection";

const ANTHROPIC =
  "https://platform.claude.com/docs/en/models/overview";

const MISTRAL =
  "https://docs.mistral.ai/models";

const DEEPSEEK =
  "https://api-docs.deepseek.com/updates/";

export const MODEL_CAPABILITIES:
  Record<string, ModelCapability> = {

  "gpt-6.3-astra": {
    high: [...SIMPLE, ...GENERAL, ...COMPLEX],
    medium: [],
    low: [],
    source: OPENAI,
  },

  "gpt-6.2-sol": {
    high: [],
    medium: [...SIMPLE, ...GENERAL, ...COMPLEX],
    low: [],
    source: OPENAI,
  },

  "gpt-6.1-terra": {
    high: [],
    medium: [...SIMPLE, "summarization", "coding"],
    low: [...GENERAL, "reasoning"],
    source: OPENAI,
  },

  "gpt-6-luna": {
    high: [],
    medium: [],
    low: [...SIMPLE, "customer-support", "coding"],
    source: OPENAI,
  },

  "claude-opus-5.5": {
    high: ["coding", "agentic"],
    medium: [...SIMPLE, ...GENERAL, "reasoning"],
    low: [],
    source: ANTHROPIC,
  },

  "claude-sonnet-5.5": {
    high: [],
    medium: [...SIMPLE, ...GENERAL, ...COMPLEX],
    low: [],
    source: ANTHROPIC,
  },

  "claude-haiku-5.5": {
    high: [],
    medium: SIMPLE,
    low: ["summarization", "customer-support"],
    source: ANTHROPIC,
  },

  "gemini-4-carbon": {
    high: ["reasoning", "coding", "agentic", "rag-qa"],
    medium: [...SIMPLE, ...GENERAL],
    low: [],
    source: "https://aistudio.google.com/models/carbon",
  },

  "gemini-4-neon": {
    high: [],
    medium: [...SIMPLE, ...GENERAL, ...COMPLEX],
    low: [],
    source: "https://aistudio.google.com/models/neon",
  },

  "gemini-3.5-flash-lite": {
    high: [],
    medium: [],
    low: [...SIMPLE, "translation", "agentic"],
    source: "https://aistudio.google.com/docs/pricing",
  },

  "mistral-large-4": {
    high: [],
    medium: [...SIMPLE, ...GENERAL, ...COMPLEX],
    low: [],
    source: MISTRAL,
  },

  "mistral-small-4": {
    high: [],
    medium: [...SIMPLE, "coding", "reasoning"],
    low: GENERAL,
    source: MISTRAL,
  },

  "ministral-3-8b": {
    high: [],
    medium: [],
    low: [...SIMPLE, "customer-support", "summarization"],
    source: MISTRAL,
  },

  "deepseek-v4-pro": {
    high: [],
    medium: [...SIMPLE, ...COMPLEX],
    low: GENERAL,
    source: DEEPSEEK,
  },

  "deepseek-flash": {
    high: [],
    medium: ["coding", "agentic"],
    low: [...SIMPLE, ...GENERAL, "reasoning"],
    source: "https://api-docs.deepseek.com/news/news261214/",
  },

  "together-muse-spark-open": {
    high: [],
    medium: ["coding", "agentic", "extraction"],
    low: ["summarization", "rag-qa"],
    source: "https://www.together.ai/blog/meta-muse-spark-open",
  },

  "together-nemotron-3.5": {
    high: [],
    medium: ["extraction", "summarization", "rag-qa", "agentic"],
    low: ["classification"],
    source: "https://www.together.ai/models/nemotron-3-5-super-vl",
  },

  "together-qwen3.5-9b": {
    high: [],
    medium: [],
    low: [...SIMPLE, "translation", "reasoning"],
    source: "https://www.together.ai/models/qwen3-5-9b",
  },
};

export const QUALITY_RANK: Record<QualityTier, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

export function getTaskQuality(
  modelId: string,
  task: TaskType
): QualityTier | undefined {
  const capability = MODEL_CAPABILITIES[modelId];

  if (!capability) return undefined;

  if (capability.high.includes(task)) return "high";
  if (capability.medium.includes(task)) return "medium";
  if (capability.low.includes(task)) return "low";

  return undefined;
}

export function meetsQualityRequirement(
  modelId: string,
  task: TaskType,
  requiredQuality: QualityTier
): boolean {
  const quality = getTaskQuality(modelId, task);

  if (!quality) return false;

  return QUALITY_RANK[quality] >=
    QUALITY_RANK[requiredQuality];
}
