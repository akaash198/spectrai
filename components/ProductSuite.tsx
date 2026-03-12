"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { clsx } from "clsx";
import { BarChart3, BrainCircuit, Layers3, Sparkles } from "lucide-react";
import { useInView } from "@/lib/hooks";

const products = [
  {
    icon: BrainCircuit,
    tag: "CORE",
    name: "Agentic orchestration",
    color: "#52e3ff",
    summary: "Coordinate autonomous agents with policy controls, tool permissions, memory, and human approvals.",
    details: [
      "Multi-agent planning and handoffs",
      "Tool-use with scoped permissions",
      "Memory, retrieval, and audit logs",
      "Approval workflows for high-risk actions",
    ],
    metrics: ["847 live agents", "11 connected systems", "100% traceability"],
  },
  {
    icon: Sparkles,
    tag: "GENAI",
    name: "Grounded generation",
    color: "#7b61ff",
    summary: "Deliver enterprise-grade copilots and assistants with retrieval, source grounding, and quality controls.",
    details: [
      "RAG pipelines with source ranking",
      "Model routing across providers",
      "Response policy enforcement",
      "Prompt and token observability",
    ],
    metrics: ["73% hallucination reduction", "8 model routes", "Role-aware answers"],
  },
  {
    icon: BarChart3,
    tag: "ML",
    name: "Predictive operations",
    color: "#ff4c96",
    summary: "Run forecasting, anomaly detection, and optimization pipelines over streaming enterprise data.",
    details: [
      "Real-time inference pipelines",
      "Feature stores and drift monitoring",
      "Experiment comparison and rollback",
      "Optimization loops tied to business KPIs",
    ],
    metrics: ["23 ms average latency", "2.5B inferences/day", "P99 under 90 ms"],
  },
  {
    icon: Layers3,
    tag: "APPS",
    name: "Vertical solutions",
    color: "#ff9f57",
    summary: "Start from proven application blueprints for supply chain, energy, risk, and field operations.",
    details: [
      "Industry-ready data models",
      "Low-code workflow configuration",
      "Role-specific action surfaces",
      "Enterprise API and event integrations",
    ],
    metrics: ["20+ deployable patterns", "6-week pilot average", "Built-in governance"],
  },
];

export default function ProductSuite() {
  const { ref, inView } = useInView();
  const [active, setActive] = useState(0);
  const current = products[active];
  const Icon = current.icon;

  const previewBadges = useMemo(() => current.metrics, [current.metrics]);

  return (
    <section id="platform" ref={ref} className="section-padding relative z-10 py-24 md:py-32">
      <div className="section-shell grid gap-10 xl:grid-cols-[320px_minmax(0,1fr)]">
        <div>
          <p className="section-eyebrow">Platform</p>
          <h2 className="section-title mt-4 max-w-[14ch]">
            One operating layer for every AI capability.
          </h2>
          <p className="section-copy mt-5 max-w-[32rem]">
            Replace disconnected pilots with a governed platform that brings agents, models, workflows, and business telemetry into one command surface.
          </p>

          <div className="mt-8 space-y-2.5">
            {products.map((product, index) => {
              const TabIcon = product.icon;
              const selected = index === active;
              return (
                <button
                  key={product.name}
                  type="button"
                  onClick={() => setActive(index)}
                  className={clsx(
                    "w-full rounded-[24px] px-5 py-4 text-left transition-all duration-300",
                    selected
                      ? "glass-card border-white/[0.1]"
                      : "border border-transparent bg-white/[0.02] hover:border-white/[0.08]"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${product.color}18` }}
                    >
                      <TabIcon size={19} style={{ color: product.color }} />
                    </div>
                    <div>
                      <div className="text-[10px] font-display font-bold uppercase tracking-[0.18em]" style={{ color: product.color }}>
                        {product.tag}
                      </div>
                      <div className="mt-1 font-display text-[17px] font-bold tracking-[-0.02em] text-white">
                        {product.name}
                      </div>
                      <p className="mt-2 text-[13px] leading-6 text-slate-mist">{product.summary}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={clsx(
            "surface-outline glass-card overflow-hidden rounded-[34px] p-5 transition-all duration-700",
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_320px]">
            <div className="rounded-[28px] border border-white/[0.06] bg-[#071222] p-3">
              <Image
                src="/images/platform-command.svg"
                alt="Platform operations dashboard"
                width={1600}
                height={1100}
                className="h-auto w-full rounded-[22px]"
              />
            </div>

            <div className="flex flex-col justify-between gap-5">
              <div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-[20px]" style={{ backgroundColor: `${current.color}18` }}>
                  <Icon size={24} style={{ color: current.color }} />
                </div>
                <h3 className="mt-5 font-display text-[30px] font-black tracking-[-0.035em] text-white">
                  {current.name}
                </h3>
                <p className="mt-4 text-[15px] leading-8 text-slate-mist">{current.summary}</p>
              </div>

              <div className="space-y-3">
                {current.details.map((detail) => (
                  <div key={detail} className="rounded-[18px] border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[14px] text-slate-mist">
                    {detail}
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                {previewBadges.map((metric) => (
                  <div key={metric} className="rounded-[18px] border border-white/[0.06] bg-[#08111d] px-4 py-4 text-[13px] font-display font-semibold text-white/86">
                    {metric}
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
