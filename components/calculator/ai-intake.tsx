"use client";

import { useState } from "react";
import { Sparkles, LoaderCircle } from "lucide-react";

import { MODELS } from "../../data/models";
import type { Workload } from "../../types/workload";

import {
  intakeOutputSchema,
  type ExtractedWorkload,
} from "../../lib/validation/intake";

import {
  workloadSchema,
  workloadsSchema,
} from "../../lib/validation/workload";

interface AIIntakeProps {
  onApply: (workloads: Workload[]) => void;
}

const numericFields = [
  { key: "monthlyRequests", label: "Monthly requests" },
  { key: "inputTokens", label: "Input tokens per request" },
  { key: "outputTokens", label: "Output tokens per request" },
  { key: "repeatedPrefixShare", label: "Repeated prefix (%)" },
  { key: "batchEligibleShare", label: "Batch eligible (%)" },
] as const;

const inputClass =
  "w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-sm text-white";

export default function AIIntake({
  onApply,
}: AIIntakeProps) {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [drafts, setDrafts] = useState<
    ExtractedWorkload[]
  >([]);

  async function extractWorkloads() {
    setError("");
    setDrafts([]);
    setLoading(true);

    try {
      const response = await fetch("/api/intake", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "AI extraction failed."
        );
      }

      const result = intakeOutputSchema.safeParse(data);

      if (!result.success) {
        throw new Error(
          "Invalid AI response. Please enter details manually."
        );
      }

      setDrafts(result.data.workloads);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "AI extraction failed."
      );
    } finally {
      setLoading(false);
    }
  }

  function updateDraft<
    K extends Exclude<
      keyof ExtractedWorkload,
      "inferredFields"
    >
  >(
    index: number,
    field: K,
    value: ExtractedWorkload[K]
  ) {
    setError("");

    setDrafts((previous) =>
      previous.map((draft, i) =>
        i === index
          ? {
              ...draft,
              [field]: value,
              inferredFields:
                draft.inferredFields.filter(
                  (item) => item !== field
                ),
            }
          : draft
      )
    );
  }

  function applyWorkloads() {
    const workloads = drafts.map(
      ({ inferredFields, ...workload }) => {
        void inferredFields;

        return {
          ...workload,
          id: crypto.randomUUID(),
        };
      }
    );

    const result = workloadsSchema.safeParse(workloads);

    if (!result.success) {
      setError(
        "Complete all missing fields and correct invalid values before continuing."
      );
      return;
    }

    onApply(result.data);
    setDrafts([]);
    setError("");
  }

  return (
    <section className="glass-card mb-6 rounded-2xl border border-emerald-500/20 p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-emerald-500/10 p-3">
          <Sparkles className="h-6 w-6 text-emerald-400" />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            Describe your AI usage
          </h2>

          <p className="text-sm text-gray-400">
            Let AI help fill in your workload details.
          </p>
        </div>
      </div>

      <textarea
        className={`${inputClass} min-h-32 resize-y`}
        aria-label="Describe your AI usage"
        placeholder="Example: We use GPT-6.2 Sol for customer support with 100,000 monthly requests, 1,500 input tokens and 500 output tokens per request."
        value={description}
        maxLength={2000}
        onChange={(event) =>
          setDescription(event.target.value)
        }
      />

      <p className="mt-2 text-right text-xs text-gray-400">
        {description.length}/2000
      </p>

      <button
        type="button"
        disabled={
          loading || description.trim().length < 10
        }
        onClick={extractWorkloads}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-black transition hover:bg-emerald-400 disabled:opacity-50"
      >
        {loading ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Analyzing your description...
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Extract workloads with AI
          </>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
        >
          {error}
          <p className="mt-1">
            You can also use the manual calculator below.
          </p>
        </div>
      )}

      {drafts.length > 0 && (
        <div className="mt-6 space-y-4">
          <h3 className="font-semibold text-white">
            Review extracted workloads
          </h3>

          <p className="text-sm text-gray-400">
            Review suggested values and complete all missing
            fields before importing.
          </p>

          {drafts.map((draft, index) => (
            <div
              key={index}
              className="space-y-4 rounded-xl border border-white/10 p-4"
            >
              <h4 className="text-sm font-semibold text-emerald-400">
                Extracted workload {index + 1}
              </h4>

              {draft.inferredFields.length > 0 && (
                <p className="rounded-lg bg-yellow-500/10 p-3 text-xs text-yellow-300">
                  AI-inferred fields:{" "}
                  {draft.inferredFields.join(", ")}
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-gray-300">
                  Workload name
                  <input
                    className={inputClass}
                    value={draft.name ?? ""}
                    onChange={(event) =>
                      updateDraft(
                        index,
                        "name",
                        event.target.value
                      )
                    }
                  />
                </label>

                <label className="text-sm text-gray-300">
                  Current model
                  <select
                    className={inputClass}
                    value={draft.modelId ?? ""}
                    onChange={(event) =>
                      updateDraft(
                        index,
                        "modelId",
                        event.target.value || null
                      )
                    }
                  >
                    <option value="">Select a model</option>

                    {MODELS.map((model) => (
                      <option key={model.id} value={model.id}>
                        {model.name}
                      </option>
                    ))}
                  </select>
                </label>

                {numericFields.map((field) => (
                  <label
                    key={field.key}
                    className="text-sm text-gray-300"
                  >
                    {field.label}

                    <input
                      type="number"
                      min={0}
                      className={inputClass}
                      value={draft[field.key] ?? ""}
                      onChange={(event) =>
                        updateDraft(
                          index,
                          field.key,
                          event.target.value === ""
                            ? null
                            : Number(event.target.value)
                        )
                      }
                    />
                  </label>
                ))}

                <label className="text-sm text-gray-300">
                  Task type
                  <select
                    className={inputClass}
                    value={draft.taskType ?? ""}
                    onChange={(event) => {
                      const result =
                        workloadSchema.shape.taskType.safeParse(
                          event.target.value
                        );

                      updateDraft(
                        index,
                        "taskType",
                        result.success ? result.data : null
                      );
                    }}
                  >
                    <option value="">Select task</option>

                    {workloadSchema.shape.taskType.options.map(
                      (task) => (
                        <option key={task} value={task}>
                          {task.replace(/-/g, " ")}
                        </option>
                      )
                    )}
                  </select>
                </label>

                <label className="text-sm text-gray-300">
                  Quality requirement

                  <select
                    className={inputClass}
                    value={draft.qualityRequirement ?? ""}
                    onChange={(event) => {
                      const result =
                        workloadSchema.shape.qualityRequirement.safeParse(
                          event.target.value
                        );

                      updateDraft(
                        index,
                        "qualityRequirement",
                        result.success ? result.data : null
                      );
                    }}
                  >
                    <option value="">Select quality</option>
                    <option value="high">Must stay frontier</option>
                    <option value="medium">Good enough is fine</option>
                    <option value="low">Cheapest that works</option>
                  </select>
                </label>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={applyWorkloads}
            className="w-full rounded-lg bg-emerald-500 px-4 py-3 font-semibold text-black hover:bg-emerald-400"
          >
            Replace calculator workloads with these values
          </button>
        </div>
      )}
    </section>
  );
}