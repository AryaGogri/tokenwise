
import Navbar from "@/components/layout/navbar";
import WorkloadForm from "@/components/calculator/workload-form";

export default function CalculatorPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden grid-background">
        <div className="pointer-events-none absolute inset-0 hero-glow" />

        <div className="relative mx-auto max-w-5xl px-6 pb-20 pt-16">

          <div className="mb-10">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Optimize your
              <span className="gradient-text">
                {" "}AI spending.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl leading-relaxed text-zinc-400">
              Tell us about your current AI workloads.
              Configure your models, token usage and
              optimization preferences.
            </p>
          </div>

          <WorkloadForm />

        </div>
      </section>
    </main>
  );
}
