
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Calculator,
  BrainCircuit,
  Layers3,
  TrendingDown,
  ShieldCheck,
  BarChart3,
  GitBranch,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/layout/navbar";

const features = [
  {
    icon: Calculator,
    title: "Intelligent Cost Analysis",
    description:
      "Understand your monthly and annual LLM spending across multiple models and workloads.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Workload Intake",
    description:
      "Describe your AI workload in plain English instead of manually entering every parameter.",
  },
  {
    icon: Layers3,
    title: "Smarter Model Selection",
    description:
      "Discover cost-effective model alternatives based on your workload and quality requirements.",
  },
  {
    icon: Zap,
    title: "Caching & Batching",
    description:
      "Identify opportunities to reduce costs through prompt caching and batch processing.",
  },
  {
    icon: GitBranch,
    title: "Intelligent Routing",
    description:
      "Explore how distributing requests across different models could reduce overall spending.",
  },
  {
    icon: BarChart3,
    title: "Shareable Reports",
    description:
      "Turn your optimization results into clear, actionable reports for your team.",
  },
];

const steps = [
  {
    number: "01",
    title: "Describe your workload",
    description:
      "Enter your usage manually or describe your AI infrastructure in plain English.",
  },
  {
    number: "02",
    title: "Analyze your costs",
    description:
      "Compare model pricing and evaluate potential optimization strategies.",
  },
  {
    number: "03",
    title: "Discover your savings",
    description:
      "Get a detailed breakdown of estimated savings and actionable recommendations.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden grid-background">
        <div className="pointer-events-none absolute inset-0 hero-glow" />

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 text-center md:pt-32">

          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-medium text-emerald-400">
            <Sparkles size={14} />
            Intelligent LLM Cost Optimization
          </div>

          <h1 className="mx-auto max-w-5xl text-5xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl">
            Stop overpaying
            <br />
            for <span className="gradient-text">AI.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-xl">
            Make every token count. Analyze your LLM workloads,
            discover smarter model alternatives, and unlock
            potential savings without compromising your quality requirements.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/calculator"
              className="flex items-center gap-3 rounded-xl bg-emerald-400 px-7 py-4 font-semibold text-black transition hover:bg-emerald-300"
            >
              Calculate your savings
              <ArrowRight size={20} />
            </Link>

            <Link
              href="#how-it-works"
              className="flex items-center gap-2 rounded-xl border border-white/10 px-7 py-4 font-medium text-white transition hover:bg-white/5"
            >
              How it works
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-5 text-xs text-zinc-400">
            {[
              "Free to use",
              "No API key required from you",
              "Transparent calculations",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                {item}
              </span>
            ))}
          </div>

          {/* Dashboard Preview */}
          <div className="glass-card mx-auto mt-20 max-w-5xl rounded-3xl p-5 text-left shadow-2xl md:p-8">

            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-emerald-400">
                  TOKENWISE ANALYTICS
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  Cost optimization overview
                </h2>
              </div>

              <span className="rounded-full border border-white/10 px-3 py-2 text-xs text-zinc-400">
                Illustrative example
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  label: "Current monthly cost",
                  value: "$4,800",
                  color: "text-white",
                },
                {
                  label: "Optimized monthly cost",
                  value: "$1,920",
                  color: "text-emerald-400",
                },
                {
                  label: "Estimated annual savings",
                  value: "$34,560",
                  color: "text-emerald-400",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-black/20 p-5"
                >
                  <p className="text-sm text-zinc-400">
                    {item.label}
                  </p>
                  <p className={`mt-3 text-3xl font-bold ${item.color}`}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-semibold">
                  Monthly cost comparison
                </h3>

                <div className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-2 text-sm text-emerald-400">
                  <TrendingDown size={16} />
                  60% savings
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between text-sm text-zinc-400">
                    <span>Current spending</span>
                    <span>$4,800</span>
                  </div>
                  <div className="h-8 rounded-lg bg-zinc-700" />
                </div>

                <div>
                  <div className="mb-2 flex justify-between text-sm text-zinc-400">
                    <span>Optimized spending</span>
                    <span>$1,920</span>
                  </div>
                  <div className="h-8 w-[40%] rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-400" />
                </div>
              </div>
            </div>

            <p className="mt-5 text-center text-xs text-zinc-400">
              Sample figures for demonstration. Actual savings
              depend on your workload, model pricing and eligibility.
            </p>
          </div>
        </div>
      </section>

      {/* Providers */}
      <section className="border-y border-white/5 bg-white/[0.015] py-12">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-xs uppercase tracking-widest text-zinc-400">
            Designed for workloads across leading AI providers
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-xl font-semibold text-zinc-400 md:gap-14">
            <span>OpenAI</span>
            <span>Anthropic</span>
            <span>Google</span>
            <span>Mistral AI</span>
            <span>DeepSeek</span>
            <span>Open Models</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <div className="mb-14 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
            Powerful features
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Everything you need to
            <br />
            <span className="gradient-text">optimize AI spending.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-zinc-400">
            A comprehensive toolkit designed to make AI
            infrastructure costs easier to understand and manage.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="glass-card rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/30"
            >
              <div className="mb-6 inline-flex rounded-xl bg-emerald-400/10 p-3 text-emerald-400">
                <feature.icon size={25} />
              </div>

              <h3 className="text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-white/5 bg-white/[0.015] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="text-sm uppercase tracking-widest text-emerald-400">
              Simple process
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              From workload to savings.
            </h2>

            <p className="mt-5 text-zinc-400">
              Three simple steps to understand your AI spending.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="glass-card rounded-2xl p-8"
              >
                <span className="text-5xl font-bold text-emerald-400/40">
                  {step.number}
                </span>

                <h3 className="mt-6 text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 text-center md:grid-cols-3">
          <div>
            <ShieldCheck className="mx-auto text-emerald-400" size={32} />
            <h3 className="mt-4 font-semibold">
              Privacy conscious
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              No provider credentials needed from users.
            </p>
          </div>

          <div>
            <Calculator className="mx-auto text-emerald-400" size={32} />
            <h3 className="mt-4 font-semibold">
              Transparent calculations
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Understand how your savings are calculated.
            </p>
          </div>

          <div>
            <Zap className="mx-auto text-emerald-400" size={32} />
            <h3 className="mt-4 font-semibold">
              Actionable recommendations
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Explore practical optimization strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-emerald-400/5 px-6 py-20 text-center">
          <div className="pointer-events-none absolute inset-0 hero-glow" />

          <div className="relative">
            <h2 className="text-4xl font-bold md:text-5xl">
              Ready to make
              <br />
              <span className="gradient-text">every token count?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-lg text-zinc-400">
              Discover where your AI budget goes and explore
              opportunities to spend smarter.
            </p>

            <Link
              href="/calculator"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-emerald-400 px-8 py-4 font-semibold text-black transition hover:bg-emerald-300"
            >
              Start optimizing
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">
          <Link href="/" className="flex items-center gap-2">
            <Layers3 className="text-emerald-400" size={25} />
            <span className="text-xl font-bold">
              Token<span className="text-emerald-400">Wise</span>
            </span>
          </Link>

          <p className="text-sm text-zinc-400">
            © 2026 TokenWise.
            Make every token count.
          </p>

          <div className="flex gap-5 text-sm text-zinc-400">
            <Link href="/#features">Features</Link>
            <Link href="/calculator">Calculator</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
