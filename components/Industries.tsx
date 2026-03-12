"use client";

import Image from "next/image";
import { clsx } from "clsx";
import { Factory, HeartPulse, Landmark, RadioTower, Shield, Zap } from "lucide-react";
import { useInView } from "@/lib/hooks";

const industries = [
  {
    icon: Factory,
    name: "Manufacturing",
    summary: "Predictive maintenance, yield optimization, and digital twins across plants.",
    metric: "+8.3% throughput",
    color: "#52e3ff",
  },
  {
    icon: Zap,
    name: "Energy",
    summary: "Grid forecasting, outage prevention, emissions intelligence, and field operations.",
    metric: "14-day lead alerts",
    color: "#ff9f57",
  },
  {
    icon: Landmark,
    name: "Finance",
    summary: "Fraud detection, AML triage, document review, and portfolio risk scoring.",
    metric: "$2.1M prevented",
    color: "#7b61ff",
  },
  {
    icon: Shield,
    name: "Defense",
    summary: "Mission planning, logistics readiness, and contested environment decision support.",
    metric: "94.2% confidence",
    color: "#ff4c96",
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    summary: "Clinical support, discovery workflows, and operational capacity optimization.",
    metric: "31% faster review",
    color: "#00d4e6",
  },
  {
    icon: RadioTower,
    name: "Telecom",
    summary: "Network anomaly detection, churn prediction, and capacity planning with live telemetry.",
    metric: "18% fewer outages",
    color: "#ff6ca8",
  },
];

export default function Industries() {
  const { ref, inView } = useInView();

  return (
    <section id="industries" ref={ref} className="section-padding relative z-10 py-24 md:py-32">
      <div className="section-shell grid gap-10 xl:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] xl:items-start">
        <div
          className={clsx(
            "transition-all duration-700",
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <p className="section-eyebrow">Industries</p>
          <h2 className="section-title mt-4 max-w-[10ch]">Purpose-built for critical sectors.</h2>
          <p className="section-copy mt-5 max-w-[34rem]">
            The platform ships with data connectors, reasoning patterns, and operating playbooks tailored to complex industries where accuracy, governance, and uptime matter.
          </p>

          <div className="surface-outline glass-card mt-8 overflow-hidden rounded-[32px] p-4">
            <Image
              src="/images/industry-network-pro.svg"
              alt="Industry network and data flow visual"
              width={1400}
              height={1000}
              className="h-auto w-full rounded-[24px]"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.name}
                className={clsx(
                  "glass-card glass-card-hover rounded-[28px] p-6 transition-all duration-700",
                  inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                )}
                style={{ transitionDelay: `${80 + index * 70}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: `${industry.color}18` }}
                  >
                    <Icon size={21} style={{ color: industry.color }} />
                  </div>
                  <div className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-display font-semibold uppercase tracking-[0.16em] text-white/70">
                    {industry.metric}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-[22px] font-black tracking-[-0.03em] text-white">
                  {industry.name}
                </h3>
                <p className="mt-3 text-[14px] leading-7 text-slate-mist">{industry.summary}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
