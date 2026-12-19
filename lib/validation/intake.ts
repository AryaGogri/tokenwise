import { z } from "zod";
import { workloadSchema } from "./workload";
import { getModelById } from "../../data/models";

export const INTAKE_FIELDS = [
  "name",
  "modelId",
  "monthlyRequests",
  "inputTokens",
  "outputTokens",
  "taskType",
  "qualityRequirement",
  "repeatedPrefixShare",
  "batchEligibleShare",
] as const;

export const intakeRequestSchema = z.object({
  description: z
    .string()
    .trim()
    .min(10, "Please provide more workload details.")
    .max(2000, "Description is too long."),
}).strict();

export const extractedWorkloadSchema = z.object({
  name: workloadSchema.shape.name.nullable(),

  modelId: workloadSchema.shape.modelId.nullable(),

  monthlyRequests:
    workloadSchema.shape.monthlyRequests.nullable(),

  inputTokens:
    workloadSchema.shape.inputTokens.nullable(),

  outputTokens:
    workloadSchema.shape.outputTokens.nullable(),

  taskType:
    workloadSchema.shape.taskType.nullable(),

  qualityRequirement:
    workloadSchema.shape.qualityRequirement.nullable(),

  repeatedPrefixShare:
    workloadSchema.shape.repeatedPrefixShare.nullable(),

  batchEligibleShare:
    workloadSchema.shape.batchEligibleShare.nullable(),

  inferredFields: z
    .array(z.enum(INTAKE_FIELDS))
    .max(9),
}).strict();

export const intakeOutputSchema = z.object({
  workloads: z
    .array(extractedWorkloadSchema)
    .min(1)
    .max(5),
}).strict().superRefine((data, context) => {
  data.workloads.forEach((workload, index) => {
    if (
      workload.modelId !== null &&
      !getModelById(workload.modelId)
    ) {
      context.addIssue({
        code: "custom",
        path: ["workloads", index, "modelId"],
        message: "AI returned an unsupported model ID.",
      });
    }
  });
});

export type IntakeRequest = z.infer<
  typeof intakeRequestSchema
>;

export type ExtractedWorkload = z.infer<
  typeof extractedWorkloadSchema
>;

export type IntakeOutput = z.infer<
  typeof intakeOutputSchema
>;