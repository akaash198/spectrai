"use client";

import { useInView } from "@/lib/hooks";
import { clsx } from "clsx";
import {
  Factory,
  Zap,
  Landmark,
  Shield,
  Heart,
  Radio,
} from "lucide-react";

const industries = [
  {
    icon: Factory,
    name: "Manufacturing",
    desc: "Predictive maintenance, yield optimization, and digital twins for smart factory operations.",
    color: "#00f0ff",
  },
  {
    icon: Zap,
    name: "Energy & Utilities",
    desc: "Grid optimization, demand forecasting, and ESG monitoring for sustainable energy.",
    color: "#ff8f3a",
  },
  {
    icon: Landmark,
    name: "Financial Services",
    desc: "Fraud detection, AML compliance, credit risk modeling, and smart lending platforms.",
    color: "#7b61ff",
  },
  {
    icon: Shield,
    name: "Defense & Intel",
    desc: "Decision advantage, contested logistics, and multi-INT fusion for mission readiness.",
    color: "#ff2d7b",
  },
  {
    icon: Heart,
    name: "Healthcare",
    desc: "Clinical decision support, drug discovery acceleration, and patient flow optimization.",
    color: "#00d4e6",
  },
  {
    icon: Radio,
    name: "Telecommunications",
    desc: "Network optimization, churn prediction, and 5G infrastructure planning with AI.",
    color: "#ff5c9a",
  },
];

export default function Industries() {
  const { ref, inView } = useInView();

  return (
    <section
      id="industries"
      ref={ref}
      className="relative z-10 py-24 md:py-32 section-padding"
    >
      <div className="max-w-[1200px] mx-auto">
        <div
          className={clsx(
            "text-center mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          <p className="text-[11px] font-display font-semibold tracking-[0.2em] uppercase text-cyan-electric mb-4">
            Industries
          </p>
          <h2 className="font-display font-black text-[36px] md:text-[52px] tracking-[-0.035em] leading-[1.05] text-white">
            AI for every vertical
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={i}
                className={clsx(
                  "glass-card glass-card-hover rounded-2xl p-8 cursor-pointer group transition-all duration-500",
                  inView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                )}
                style={{ transitionDelay: `${150 + i * 80}ms` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${ind.color}10` }}
                >
                  <Icon size={22} style={{ color: ind.color }} />
                </div>
                <h3 className="font-display font-bold text-[18px] text-white mb-3 tracking-tight">
                  {ind.name}
                </h3>
                <p className="text-[14px] text-slate-mist leading-relaxed">
                  {ind.desc}
                </p>
                <div className="mt-5 flex items-center gap-1.5 text-[12px] font-display font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: ind.color }}>
                  Learn more
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
