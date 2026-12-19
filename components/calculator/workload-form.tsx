"use client";

import AIIntake from "./ai-intake";
import ResultsDashboard from "@/components/results/results-dashboard";
import {
  optimizeWorkloads,
  type OptimizationReport,
} from "@/lib/engine/optimize";

import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import {
  Plus,
  Trash2,
  Calculator,
  Layers3,
  Database,
} from "lucide-react";
import { z } from "zod";
import {
  MODELS,
  PROVIDERS,
  getModelById,
  getModelsByProvider,
} from "@/data/models";
import {
  workloadSchema,
  workloadsSchema,
} from "@/lib/validation/workload";
import type {
  Workload,
  Provider,
  TaskType,
  QualityTier,
} from "@/types/workload";

const STORAGE_KEY = "tokenwise-workloads-v1";


const TASKS: { value: TaskType; label: string }[] = [
  { value: "classification", label: "Classification" },
  { value: "extraction", label: "Data extraction" },
  { value: "summarization", label: "Summarization" },
  { value: "customer-support", label: "Chat / Customer support" },
  { value: "content-generation", label: "Content generation" },
  { value: "coding", label: "Code generation" },
  { value: "reasoning", label: "Reasoning" },
  { value: "translation", label: "Translation" },
  { value: "rag-qa", label: "RAG / Q&A" },
  { value: "agentic", label: "Agentic / Multi-step" },
  { value: "other", label: "Other" },
];


const inputStyle =
  "mt-2 w-full rounded-xl border border-white/10 bg-[#080d0b] px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400";

function createWorkload(id: string): Workload {
  return {
    id,
    name: "New workload",
    modelId: MODELS[0].id,
    monthlyRequests: 100000,
    inputTokens: 1500,
    outputTokens: 500,
    taskType: "customer-support",
    qualityRequirement: "medium",
    repeatedPrefixShare: 0,
    batchEligibleShare: 0,
  };
}

const draftSchema = z.array(
  workloadSchema.extend({
    name: z.string(),
    monthlyRequests: z.number(),
    inputTokens: z.number(),
    outputTokens: z.number(),
    repeatedPrefixShare: z.number(),
    batchEligibleShare: z.number(),
  })
).min(1).max(20);

function loadWorkloads(): Workload[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const result = draftSchema.safeParse(
        JSON.parse(saved)
      );

      if (result.success) {
        return result.data;
      }
    }
  } catch {
    // Use default values if storage is unavailable.
  }

  return [createWorkload("initial-workload")];
}

const subscribe = () => () => undefined;

export default function WorkloadForm() {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <div className="glass-card rounded-2xl p-8 text-zinc-400">
        Loading workload editor...
      </div>
    );
  }

  return <WorkloadEditor />;
}

function WorkloadEditor() {
  const [workloads, setWorkloads] =
    useState<Workload[]>(loadWorkloads);

  const [errors, setErrors] = useState<string[]>([]);
  const [report, setReport] = useState<OptimizationReport | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(workloads)
      );
    } catch {
      console.warn("Unable to save workloads locally.");
    }
  }, [workloads]);

  function updateWorkload(
    id: string,
    changes: Partial<Workload>
  ) {
    setWorkloads((previous) =>
      previous.map((workload) =>
        workload.id === id
          ? { ...workload, ...changes }
          : workload
      )
    );

    setReport(null);
    setErrors([]);
  }

  function addWorkload(example = false) {
    if (workloads.length >= 20) return;

    const workload = createWorkload(
      crypto.randomUUID()
    );

    if (example) {
      workload.name = "Customer support chatbot";
      workload.repeatedPrefixShare = 40;
      workload.batchEligibleShare = 30;
    } else {
      workload.name = `Workload ${workloads.length + 1}`;
    }

    setWorkloads((previous) => [
      ...previous,
      workload,
    ]);

    setReport(null);
    setErrors([]);
  }

  function removeWorkload(id: string) {
    if (workloads.length <= 1) return;

    setWorkloads((previous) =>
      previous.filter((workload) => workload.id !== id)
    );

    setReport(null);
    setErrors([]);
  }

  function validateWorkloads() {
    const result = workloadsSchema.safeParse(workloads);

    if (!result.success) {
      setErrors(
        result.error.issues.map((issue) => {
          const index = issue.path[0];

          return `Workload ${
            typeof index === "number" ? index + 1 : ""
          }: ${issue.path.slice(1).join(".")} — ${issue.message}`;
        })
      );

      setReport(null);
      return;
    }

    const invalidModels = result.data.filter(
      (workload) => !getModelById(workload.modelId)
    );

    if (invalidModels.length > 0) {
      setErrors(["Please select a valid AI model."]);
      setReport(null);
      return;
    }

    setErrors([]);
    try {
      setReport(optimizeWorkloads(result.data));
    } catch (error) {
      setReport(null);
      setErrors([
        error instanceof Error
          ? error.message
          : "Unable to calculate workload costs.",
      ]);
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        validateWorkloads();
      }}
      className="space-y-6"
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-zinc-400">
          <Database size={16} />
          Drafts stored in this browser when available
        </div>

        <button
          type="button"
          disabled={workloads.length >= 20}
          onClick={() => addWorkload(true)}
          className="rounded-xl border border-emerald-400/30 px-4 py-3 text-sm text-emerald-400 hover:bg-emerald-400/10 disabled:opacity-40"
        >
          Add example workload
        </button>
      </div>
      <AIIntake
        onApply={(extractedWorkloads) => {
          setWorkloads(extractedWorkloads);
          setReport(null);
          setErrors([]);
        }}
      />
      {workloads.map((workload, index) => {
        const model = getModelById(workload.modelId);
        const provider = model?.provider || PROVIDERS[0];

        return (
          <section
            key={workload.id}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="mb-8 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-400/10 p-3">
                  <Layers3 className="text-emerald-400" />
                </div>

                <div>
                  <h2 className="text-xl font-semibold">
                    Workload {index + 1}
                  </h2>
                  <p className="text-sm text-zinc-400">
                    Configure your current AI usage
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={workloads.length === 1}
                onClick={() => removeWorkload(workload.id)}
                aria-label={`Remove workload ${index + 1}`}
                className="rounded-lg p-3 text-red-400 hover:bg-red-400/10 disabled:opacity-30"
              >
                <Trash2 size={20} />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {/* Workload name */}
              <label className="md:col-span-2 text-sm text-zinc-300">
                Workload name
                <input
                  className={inputStyle}
                  value={workload.name}
                  maxLength={100}
                  onChange={(e) =>
                    updateWorkload(workload.id, {
                      name: e.target.value,
                    })
                  }
                />
              </label>

              {/* Provider */}
              <label className="text-sm text-zinc-300">
                AI provider
                <select
                  className={inputStyle}
                  value={provider}
                  onChange={(e) => {
                    const selectedProvider =
                      e.target.value as Provider;

                    const models =
                      getModelsByProvider(selectedProvider);

                    updateWorkload(workload.id, {
                      modelId: models[0].id,
                    });
                  }}
                >
                  {PROVIDERS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              {/* Model */}
              <label className="text-sm text-zinc-300">
                Current model
                <select
                  className={inputStyle}
                  value={workload.modelId}
                  onChange={(e) =>
                    updateWorkload(workload.id, {
                      modelId: e.target.value,
                    })
                  }
                >
                  {getModelsByProvider(provider).map(
                    (item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    )
                  )}
                </select>
              </label>

              {/* Usage fields */}
              {(
                [
                  ["monthlyRequests", "Monthly requests", 1, 1000000000],
                  ["inputTokens", "Input tokens per request", 1, 2000000],
                  ["outputTokens", "Output tokens per request", 0, 1000000],
                ] as const
              ).map(([field, label, min, max]) => (
                <label
                  key={field}
                  className="text-sm text-zinc-300"
                >
                  {label}
                  <input
                    type="number"
                    className={inputStyle}
                    min={min}
                    max={max}
                    step={1}
                    value={workload[field]}
                    onChange={(e) =>
                      updateWorkload(workload.id, {
                        [field]: Number(e.target.value),
                      })
                    }
                  />
                </label>
              ))}

              {/* Task type */}
              <label className="text-sm text-zinc-300">
                Task type
                <select
                  className={inputStyle}
                  value={workload.taskType}
                  onChange={(e) =>
                    updateWorkload(workload.id, {
                      taskType: e.target.value as TaskType,
                    })
                  }
                >
                  {TASKS.map((task) => (
                    <option
                      key={task.value}
                      value={task.value}
                    >
                      {task.label}
                    </option>
                  ))}
                </select>
              </label>

              {/* Quality */}
              <label className="text-sm text-zinc-300">
                Minimum quality requirement
                <select
                  className={inputStyle}
                  value={workload.qualityRequirement}
                  onChange={(e) =>
                    updateWorkload(workload.id, {
                      qualityRequirement:
                        e.target.value as QualityTier,
                    })
                  }
                >
                 <option value="low">Cheapest that works</option>
                 <option value="medium">Good enough is fine</option>
                 <option value="high">Must stay frontier</option>
                </select>
              </label>

              {/* Caching and batching */}
              {(
                [
                  ["repeatedPrefixShare", "Repeated prompt prefix (%)"],
                  ["batchEligibleShare", "Batch-eligible requests (%)"],
                ] as const
              ).map(([field, label]) => (
                <label
                  key={field}
                  className="text-sm text-zinc-300"
                >
                  {label}
                  <input
                    type="number"
                    className={inputStyle}
                    min={0}
                    max={100}
                    value={workload[field]}
                    onChange={(e) =>
                      updateWorkload(workload.id, {
                        [field]: Number(e.target.value),
                      })
                    }
                  />
                </label>
              ))}
            </div>

            {/* Pricing preview */}
            {model && (
              <div className="mt-8 rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-5">
                <p className="mb-4 text-sm font-medium text-emerald-400">
                  Selected model pricing
                </p>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                  <div>
                    <p className="text-xs text-zinc-400">
                      Input / 1M tokens
                    </p>
                    <p className="mt-1 text-xl font-semibold">
                      ${model.inputPrice}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-400">
                      Output / 1M tokens
                    </p>
                    <p className="mt-1 text-xl font-semibold">
                      ${model.outputPrice}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-zinc-400">
                      Model tier
                    </p>
                    <p className="mt-1 text-xl font-semibold capitalize">
                      {model.tier}
                    </p>
                  </div>
                </div>

                <a
                  href={model.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-xs text-emerald-400 underline"
                >
                  View official pricing source
                </a>

                <p className="mt-2 text-xs text-zinc-400">
                  Base catalogue rates. Context length and
                  pricing conditions may affect actual costs.
                </p>
              </div>
            )}
          </section>
        );
      })}

      <button
        type="button"
        disabled={workloads.length >= 20}
        onClick={() => addWorkload()}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-emerald-400/30 py-5 font-medium text-emerald-400 hover:bg-emerald-400/5 disabled:opacity-40"
      >
        <Plus size={20} />
        Add another workload
      </button>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/30 bg-red-400/5 p-5 text-sm text-red-300"
        >
          <p className="mb-2 font-semibold">
            Please correct the following:
          </p>

          <ul className="list-disc space-y-1 pl-5">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-400 px-6 py-4 font-semibold text-black transition hover:bg-emerald-300"
      >
        <Calculator size={20} />
        Analyze my AI costs
      </button>

      {report && <ResultsDashboard report={report} />}
    </form>
  );
}
