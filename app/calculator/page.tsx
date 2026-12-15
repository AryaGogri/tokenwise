
import Navbar from "@/components/layout/navbar";
import { Calculator } from "lucide-react";

export default function CalculatorPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-400/10">
          <Calculator
            size={36}
            className="text-emerald-400"
          />
        </div>

        <h1 className="text-4xl font-bold md:text-5xl">
          LLM Cost
          <span className="text-emerald-400">
            {" "}Calculator
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-zinc-400">
          Analyze your AI workloads and discover potential
          cost optimization opportunities.
        </p>

        <div className="glass-card mx-auto mt-12 max-w-3xl rounded-2xl p-12">
          <p className="text-zinc-400">
            Workload calculator is under development.
          </p>
        </div>
      </section>
    </main>
  );
}

