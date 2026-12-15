
import { z } from "zod";

export const workloadSchema = z.object({
  id: z.string().min(1),

  name: z.string().trim().min(1).max(100),

  modelId: z.string().min(1),

  monthlyRequests: z.number()
    .int()
    .min(1)
    .max(1_000_000_000),

  inputTokens: z.number()
    .int()
    .min(1)
    .max(2_000_000),

  outputTokens: z.number()
    .int()
    .min(0)
    .max(1_000_000),

  taskType: z.enum([
    "classification",
    "extraction",
    "summarization",
    "customer-support",
    "content-generation",
    "coding",
    "reasoning",
    "translation",
    "rag-qa",
    "agentic",
    "other",
  ]),

  qualityRequirement: z.enum([
    "low",
    "medium",
    "high",
  ]),

  repeatedPrefixShare: z.number()
    .min(0)
    .max(100),

  batchEligibleShare: z.number()
    .min(0)
    .max(100),
});

export const workloadsSchema = z.array(
  workloadSchema
).min(1).max(20);

export type ValidatedWorkload =
  z.infer<typeof workloadSchema>;
