
"use client";

import {
  TrendingDown,
  DollarSign,
  ArrowDownRight,
  BarChart3,
  Info,
  CheckCircle2,
} from "lucide-react";

import { getModelById } from "@/data/models";

import type {
  OptimizationReport,
} from "@/lib/engine/optimize";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function ResultsDashboard({
  report,
}: {
  report: OptimizationReport;
}) {
  const technicalSavings =
    report.currentMonthlyCost -
    report.costBeforeCommittedDiscount;

  const levers = [
    {
      name: "Model replacement",
      value: report.leverSavings.modelReplacement,
    },
    {
      name: "Intelligent routing",
      value: report.leverSavings.routing,
    },
    {
      name: "Prompt caching",
      value: report.leverSavings.caching,
    },
    {
      name: "Batch processing",
      value: report.leverSavings.batch,
    },
    {
      name: "Committed capacity (assumed)",
      value: report.leverSavings.committedCapacity,
    },
  ];

  return (
    <section
      id="results"
      className="mt-16 space-y-8 scroll-mt-24"
      aria-label="Optimization results"
    >
      {/* Header */}
      <div>
        <div className="mb-4 inline-flex items-center gap-2 text-sm text-emerald-400">
          <CheckCircle2 size={18} />
          Analysis complete
        </div>

        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          Your optimization
          <span className="gradient-text">
            {" "}report.
          </span>
        </h2>

        <p className="mt-4 text-zinc-400">
          Estimated savings across {report.workloads.length}
          {" "}configured workloads.
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Current monthly spend"
          value={formatCurrency(
            report.currentMonthlyCost
          )}
          description="Estimated standard API pricing"
        />

        <MetricCard
          label="Optimized monthly spend"
          value={formatCurrency(
            report.costBeforeCommittedDiscount
          )}
          description="Before committed-capacity discount"
          highlight
        />

        <MetricCard
          label="Potential annual savings"
          value={formatCurrency(
            technicalSavings * 12
          )}
          description="Technical optimization savings"
          highlight
        />

        <MetricCard
          label="Technical cost reduction"
          value={`${
            report.currentMonthlyCost > 0
              ? (
                  technicalSavings /
                  report.currentMonthlyCost * 100
                ).toFixed(1)
              : "0.0"
          }%`}
          description="Compared with your current spending"
          highlight
        />
      </div>

      {/* Cost comparison */}
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="mb-8 flex items-center gap-3">
          <BarChart3
            className="text-emerald-400"
            size={24}
          />

          <h3 className="text-xl font-semibold">
            Monthly cost comparison
          </h3>
        </div>

        <div className="space-y-6">
          <CostBar
            label="Current spending"
            value={report.currentMonthlyCost}
            max={report.currentMonthlyCost}
            color="bg-zinc-600"
          />

          <CostBar
            label="After technical optimization"
            value={report.costBeforeCommittedDiscount}
            max={report.currentMonthlyCost}
            color="bg-emerald-500"
          />

          <CostBar
            label="With hypothetical Meterline discount"
            value={report.optimizedMonthlyCost}
            max={report.currentMonthlyCost}
            color="bg-emerald-300"
          />
        </div>
      </div>

      {/* Savings breakdown */}
      <div className="glass-card rounded-2xl p-6 md:p-8">
        <div className="mb-7 flex items-center gap-3">
          <TrendingDown
            className="text-emerald-400"
            size={24}
          />

          <h3 className="text-xl font-semibold">
            Monthly savings breakdown
          </h3>
        </div>

        <div className="space-y-6">
          {levers.map((lever) => (
            <CostBar
              key={lever.name}
              label={lever.name}
              value={lever.value}
              max={report.monthlySavings}
              color={
                lever.name.includes("Committed")
                  ? "bg-emerald-300"
                  : "bg-emerald-600"
              }
            />
          ))}
        </div>
      </div>

      {/* Workload reports */}
      {report.workloads.map((workload) => {
        const currentModel = getModelById(
          workload.currentModelId
        );

        const recommendedModel = getModelById(
          workload.recommendedModelId
        );

        const workloadTechnicalSavings =
          workload.currentMonthlyCost -
          workload.costBeforeCommittedDiscount;

        return (
          <article
            key={workload.workloadId}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-2xl font-semibold">
              {workload.workloadName}
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Current model: {
                currentModel?.name ||
                workload.currentModelId
              }
            </p>

            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/20 p-5">
                <p className="text-sm text-zinc-400">
                  Current monthly cost
                </p>

                <p className="mt-2 text-2xl font-semibold">
                  {formatCurrency(
                    workload.currentMonthlyCost
                  )}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                <p className="text-sm text-zinc-400">
                  Technical monthly savings
                </p>

                <p className="mt-2 text-2xl font-semibold text-emerald-400">
                  {formatCurrency(
                    workloadTechnicalSavings
                  )}
                </p>
              </div>
            </div>

            {/* Selected strategy */}
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
              <p className="text-sm font-medium text-emerald-400">
                Recommended strategy
              </p>

              <p className="mt-2 text-lg font-semibold">
                {workload.strategy === "keep"
                  ? "Retain your current model"
                  : workload.strategy === "replace"
                  ? `Evaluate migration to ${recommendedModel?.name || workload.recommendedModelId}`
                  : `Route ${workload.routedRequests.toLocaleString()} requests to ${recommendedModel?.name || workload.recommendedModelId}`}
              </p>

              <p className="mt-2 text-sm text-zinc-400">
                Estimated from model prices and
                task-specific quality requirements.
                Validate performance before migration.
              </p>
            </div>

            {/* Alternatives */}
            <h4 className="mb-4 mt-8 text-lg font-semibold">
              Model alternatives
            </h4>

            {workload.alternatives.length === 0 ? (
              <p className="rounded-xl border border-white/10 p-5 text-sm text-zinc-400">
                No cheaper model alternatives meet
                the current recommendation policy.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] text-left text-sm">
                  <thead className="border-b border-white/10 text-zinc-400">
                    <tr>
                      <th scope="col" className="p-3">
                        Model
                      </th>
                      <th scope="col" className="p-3">
                        Quality estimate
                      </th>
                      <th scope="col" className="p-3">
                        Monthly base cost
                      </th>
                      <th scope="col" className="p-3">
                        Potential savings
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {workload.alternatives.map(
                      (alternative) => (
                        <tr
                          key={alternative.model.id}
                          className="border-b border-white/5 hover:bg-white/5"
                        >
                          <td className="p-3">
                            <p className="font-medium">
                              {alternative.model.name}
                            </p>

                            <p className="mt-1 text-xs text-zinc-400">
                              {alternative.model.provider}
                            </p>

                            <a
                              href={alternative.source}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-block text-xs text-emerald-400 underline"
                            >
                              Capability evidence
                            </a>

                            <p className="mt-2 max-w-xs text-xs text-zinc-400">
                              {alternative.reason}
                            </p>
                          </td>

                          <td className="p-3 capitalize">
                            {alternative.quality}
                          </td>

                          <td className="p-3">
                            {formatCurrency(
                              alternative.monthlyCost
                            )}
                          </td>

                          <td className="p-3 text-emerald-400">
                            {alternative.savingsPercentage.toFixed(1)}%
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* Separate routing scenario */}
            {workload.routingScenario && (
              <div className="mt-6 rounded-xl border border-white/10 p-5">
                <p className="font-medium">
                  Alternative routing scenario
                </p>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Route {
                    workload.routingScenario.routingShare.toFixed(1)
                  }% of suitable requests to {
                    getModelById(
                      workload.routingScenario.modelId
                    )?.name ||
                    workload.routingScenario.modelId
                  }.
                </p>

                <p className="mt-3 font-semibold text-emerald-400">
                  {formatCurrency(
                    workload.routingScenario.monthlySavings
                  )} estimated monthly base-price savings
                </p>

                <p className="mt-2 text-xs text-zinc-400">
                  This is a separate scenario and is
                  not added to full replacement savings.
                </p>
              </div>
            )}
          </article>
        );
      })}

      {/* Meterline commercial scenario */}
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-6 md:p-8">
        <DollarSign
          className="mb-4 text-emerald-400"
          size={32}
        />

        <h3 className="text-2xl font-bold">
          Unlock additional savings with Meterline
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          A hypothetical 20% committed-capacity
          discount could reduce the remaining spending
          even further.
        </p>

        <p className="mt-5 text-4xl font-bold text-emerald-400">
          {formatCurrency(report.optimizedMonthlyCost)}
          <span className="text-base font-normal text-zinc-400">
            {" "}/ month
          </span>
        </p>

        <p className="mt-4 text-zinc-300">
          Total potential annual savings:{" "}
          <strong className="text-emerald-400">
            {formatCurrency(report.annualSavings)}
          </strong>
        </p>

        {report.monthlySavings > 1000 && (
          <p className="mt-4 rounded-lg bg-emerald-400/10 p-4 text-sm text-emerald-300">
            Your estimated savings exceed $1,000 per
            month. A committed-capacity arrangement
            may be worth evaluating.
          </p>
        )}

        {report.monthlySavings < 50 && (
          <p className="mt-4 text-sm text-zinc-300">
            Your workload has limited estimated savings.
            Monitoring future model price reductions
            may be more useful than switching today.
          </p>
        )}

        <p className="mt-4 text-xs text-zinc-400">
          This is an assignment-specific hypothetical
          commercial scenario, not an actual offer.
        </p>
      </div>

      {/* Assumptions */}
      <div className="rounded-2xl border border-white/10 p-6">
        <div className="mb-4 flex items-center gap-2">
          <Info
            className="text-emerald-400"
            size={20}
          />

          <h3 className="font-semibold">
            Assumptions and limitations
          </h3>
        </div>

        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-400">
          {report.workloads[0]?.assumptions.map(
            (assumption) => (
              <li key={assumption}>
                {assumption}
              </li>
            )
          )}

          <li>
            Provider availability, context limits,
            tokenization and API prices may change.
          </li>
        </ul>
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  description,
  highlight = false,
}: {
  label: string;
  value: string;
  description: string;
  highlight?: boolean;
}) {
  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">
          {label}
        </p>

        {highlight && (
          <ArrowDownRight
            className="text-emerald-400"
            size={20}
          />
        )}
      </div>

      <p
        className={`mt-4 text-3xl font-bold break-words ${
          highlight
            ? "text-emerald-400"
            : "text-white"
        }`}
      >
        {value}
      </p>

      <p className="mt-3 text-xs text-zinc-400">
        {description}
      </p>
    </div>
  );
}

function CostBar({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const width = max > 0
    ? Math.min(100, Math.max(0, value / max * 100))
    : 0;

  return (
    <div>
      <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
        <span className="text-zinc-400">
          {label}
        </span>

        <span className="font-medium">
          {formatCurrency(value)}
        </span>
      </div>

      <div
        aria-hidden="true"
        className="h-5 overflow-hidden rounded-md bg-white/5"
      >
        <div
          className={`h-full rounded-md transition-all duration-500 ${color}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
