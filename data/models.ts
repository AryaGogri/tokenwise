
import type { AIModel, Provider } from "@/types/workload";

export const PROVIDERS: Provider[] = [
  "OpenAI",
  "Anthropic",
  "Google",
  "Mistral",
  "DeepSeek",
  "Hosted Open Models",
];

const SOURCES: Record<Provider, string> = {
  OpenAI: "https://developers.openai.com/api/docs/pricing",
  Anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  Google: "https://ai.google.dev/gemini-api/docs/pricing",
  Mistral: "https://docs.mistral.ai/inference/pricing",
  DeepSeek: "https://api-docs.deepseek.com/quick_start/pricing/",
  "Hosted Open Models": "https://www.together.ai/pricing",
};

function createModel(
  id: string,
  name: string,
  provider: Provider,
  tier: AIModel["tier"],
  inputPrice: number,
  outputPrice: number,
  cachedInputPrice?: number,
  batchInputPrice?: number,
  batchOutputPrice?: number
): AIModel {
  return {
    id,
    name,
    provider,
    tier,
    inputPrice,
    outputPrice,
    cachedInputPrice,
    batchInputPrice,
    batchOutputPrice,
    sourceUrl: SOURCES[provider],
    verifiedAt: "2026-12-16",
  };
}

export const MODELS: AIModel[] = [
  // OpenAI
  createModel(
    "gpt-6.3-astra", "GPT-6.3 Astra",
    "OpenAI", "flagship",
    8, 40, 0.4, 4, 20
  ),
  createModel(
    "gpt-6.2-sol", "GPT-6.2 Sol",
    "OpenAI", "mid",
    2, 10, 0.1, 1, 5
  ),
  createModel(
    "gpt-6.1-terra", "GPT-6.1 Terra",
    "OpenAI", "mid",
    1, 5, 0.05, 0.5, 2.5
  ),
  createModel(
    "gpt-6-luna", "GPT-6 Luna",
    "OpenAI", "small",
    0.1, 0.5, 0.01, 0.05, 0.25
  ),

  // Anthropic
  createModel(
    "claude-opus-5.5", "Claude Opus 5.5",
    "Anthropic", "flagship",
    4, 20, 0.2, 2, 10
  ),
  createModel(
    "claude-sonnet-5.5", "Claude Sonnet 5.5",
    "Anthropic", "mid",
    2, 10, 0.1, 1, 5
  ),
  createModel(
    "claude-haiku-5.5", "Claude Haiku 5.5",
    "Anthropic", "small",
    0.1, 0.5, 0.01, 0.05, 0.25
  ),

  // Google Gemini
  createModel(
    "gemini-4-carbon", "Gemini 4 Carbon",
    "Google", "flagship",
    4, 20, 0.2, 2, 10
  ),
  createModel(
    "gemini-4-neon", "Gemini 4 Neon",
    "Google", "mid",
    3, 15, 0.15, 1.5, 7.5
  ),
  createModel(
    "gemini-3.5-flash-lite", "Gemini 3.5 Flash-Lite",
    "Google", "small",
    0.3, 2.5, 0.03, 0.15, 1.25
  ),

  // Mistral
  createModel(
    "mistral-large-4", "Mistral Large 4",
    "Mistral", "flagship",
    0.7, 2.1, 0.07
  ),
  createModel(
    "mistral-small-4", "Mistral Small 4",
    "Mistral", "mid",
    0.15, 0.6
  ),
  createModel(
    "ministral-3-8b", "Ministral 3 8B",
    "Mistral", "small",
    0.15, 0.15
  ),

  // DeepSeek — peak pricing
  createModel(
    "deepseek-v4-pro", "DeepSeek V4 Pro",
    "DeepSeek", "flagship",
    1.32, 3.96, 0.044
  ),
  createModel(
    "deepseek-flash", "DeepSeek V4.1 Flash",
    "DeepSeek", "mid",
    0.3, 1.2, 0.006
  ),

  // Hosted open-weight models via Together AI
  createModel(
    "together-muse-spark-open",
    "Muse Spark Open 816B A42B",
    "Hosted Open Models", "flagship",
    1.25, 4.25, 0.15
  ),
  createModel(
    "together-nemotron-3.5",
    "NVIDIA Nemotron 3.5 Super VL",
    "Hosted Open Models", "mid",
    0.15, 0.5, 0.02
  ),
  createModel(
    "together-qwen3.5-9b",
    "Qwen 3.5 9B",
    "Hosted Open Models", "small",
    0.17, 0.25
  ),
];

export function getModelById(id: string) {
  return MODELS.find((model) => model.id === id);
}

export function getModelsByProvider(provider: Provider) {
  return MODELS.filter(
    (model) => model.provider === provider
  );
}
