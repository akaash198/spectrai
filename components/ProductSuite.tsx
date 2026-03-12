"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { useInView } from "@/lib/hooks";
import {
  Hexagon,
  Sparkles,
  BarChart3,
  Layers,
} from "lucide-react";

const products = [
  {
    icon: Hexagon,
    name: "Agentic Platform",
    tag: "CORE",
    color: "#00f0ff",
    desc: "Build, deploy, and orchestrate autonomous AI agents that reason, plan, and act across enterprise workflows with full observability and governance.",
    features: [
      "Multi-agent orchestration",
      "Tool-use & function calling",
      "Memory & context management",
      "Enterprise guardrails",
      "Human-in-the-loop controls",
      "Agent performance analytics",
    ],
  },
  {
    icon: Sparkles,
    name: "Generative AI",
    tag: "GENAI",
    color: "#7b61ff",
    desc: "Enterprise-grade generative AI with retrieval-augmented generation, grounded in your proprietary data with hallucination detection built in.",
    features: [
      "RAG pipeline builder",
      "Multi-model routing",
      "Citation & grounding",
      "Fine-tuning studio",
      "Content safety filters",
      "Token-level cost tracking",
    ],
  },
  {
    icon: BarChart3,
    name: "Predictive Analytics",
    tag: "ML",
    color: "#ff2d7b",
    desc: "Production ML pipelines for demand forecasting, anomaly detection, predictive maintenance, and optimization across billions of time-series data points.",
    features: [
      "AutoML + feature store",
      "Real-time inference",
      "Drift detection",
      "Explainability dashboard",
      "A/B model comparison",
      "Federated learning",
    ],
  },
  {
    icon: Layers,
    name: "AI Applications",
    tag: "APPS",
    color: "#ff8f3a",
    desc: "Pre-built, configurable AI applications for supply chain, energy, finance, and defense — deployable in weeks, not months.",
    features: [
      "20+ turnkey applications",
      "Industry-specific models",
      "Low-code customization",
      "API-first architecture",
      "One-click deployment",
      "White-label options",
    ],
  },
];

export default function ProductSuite() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView();

  const current = products[active];
  const Icon = current.icon;

  return (
    <section
      id="platform"
      ref={ref}
      className="relative z-10 py-24 md:py-32 section-padding"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div
          className={clsx(
            "mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          <p className="text-[11px] font-display font-semibold tracking-[0.2em] uppercase text-cyan-electric mb-4">
            Platform
          </p>
          <h2 className="font-display font-black text-[36px] md:text-[52px] tracking-[-0.035em] leading-[1.05] text-white max-w-[500px]">
            One platform.
            <br />
            <span className="text-slate-mist/60">Every AI capability.</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Tab list */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible lg:min-w-[280px] pb-2 lg:pb-0">
            {products.map((p, i) => {
              const TabIcon = p.icon;
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={clsx(
                    "flex items-center gap-3 px-5 py-4 rounded-2xl text-left transition-all duration-300 whitespace-nowrap lg:whitespace-normal min-w-fit lg:min-w-0",
                    active === i
                      ? "glass-card border-white/[0.08]"
                      : "bg-transparent border border-transparent hover:bg-white/[0.02]"
                  )}
                >
                  <TabIcon
                    size={22}
                    className="flex-shrink-0 transition-colors duration-300"
                    style={{
                      color: active === i ? p.color : "rgba(160,160,192,0.4)",
                    }}
                  />
                  <div>
                    <span
                      className="block text-[10px] font-display font-bold tracking-[0.12em]"
                      style={{
                        color:
                          active === i ? p.color : "rgba(160,160,192,0.4)",
                      }}
                    >
                      {p.tag}
                    </span>
                    <span
                      className={clsx(
                        "block text-[15px] font-display font-semibold mt-0.5 transition-colors",
                        active === i ? "text-white" : "text-slate-ghost"
                      )}
                    >
                      {p.name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail card */}
          <div className="flex-1 glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            {/* Ambient glow */}
            <div
              className="absolute -top-20 -right-20 w-[300px] h-[300px] rounded-full pointer-events-none transition-all duration-700"
              style={{
                background: `radial-gradient(circle, ${current.color}15, transparent 70%)`,
              }}
            />

            <div className="relative z-10">
              <Icon
                size={44}
                className="mb-6 transition-colors duration-500"
                style={{ color: current.color }}
              />
              <h3 className="font-display font-bold text-[28px] md:text-[34px] tracking-[-0.02em] text-white mb-5">
                {current.name}
              </h3>
              <p className="text-[16px] leading-[1.75] text-slate-mist mb-10 max-w-[520px]">
                {current.desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.features.map((f, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-white/[0.08] transition-colors"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: current.color }}
                    />
                    <span className="text-[13px] text-white/80 font-medium">
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
