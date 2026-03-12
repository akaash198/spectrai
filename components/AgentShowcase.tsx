"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { clsx } from "clsx";
import { useInView } from "@/lib/hooks";

const workflow = [
  "Detect risk, opportunity, or performance drift in live operations.",
  "Reason across telemetry, documents, business rules, and prior actions.",
  "Recommend next steps or trigger governed actions through your systems.",
  "Monitor outcomes and retrain policies from execution feedback.",
];

const useCases = [
  { label: "Maintenance advisor", value: "34% lower reactive work" },
  { label: "Supply control tower", value: "19% faster issue resolution" },
  { label: "Risk copilot", value: "$2.1M fraud exposure prevented" },
];

export default function AgentShowcase() {
  const { ref, inView } = useInView();

  return (
    <section id="solutions" ref={ref} className="section-padding relative z-10 py-24 md:py-32 overflow-hidden">
      <div className="bg-radial-magenta pointer-events-none absolute -left-24 top-16 h-[30rem] w-[30rem] rounded-full opacity-50" />
      <div className="section-shell grid gap-10 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-center">
        <div
          className={clsx(
            "transition-all duration-700",
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <p className="section-eyebrow">Solutions</p>
          <h2 className="section-title mt-4 max-w-[12ch]">
            Operational intelligence your teams can trust.
          </h2>
          <p className="section-copy mt-5 max-w-[34rem]">
            Spectra turns data-heavy workflows into guided decisions and governed actions. Every answer is grounded, every action is auditable, and every workflow is built for human oversight.
          </p>

          <div className="mt-8 space-y-3">
            {workflow.map((step) => (
              <div key={step} className="flex gap-3 rounded-[22px] border border-white/[0.06] bg-white/[0.02] px-4 py-4">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-cyan-electric" />
                <p className="text-[14px] leading-7 text-slate-mist">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/docs" className="button-secondary">
              Explore the docs
            </Link>
            <Link href="/#demo" className="button-primary">
              Design a pilot
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div
          className={clsx(
            "transition-all duration-700 delay-150",
            inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <div className="surface-outline glass-card overflow-hidden rounded-[34px] p-5">
            <div className="rounded-[28px] border border-white/[0.06] bg-[#071222] p-3">
              <Image
                src="/images/demo-briefing.svg"
                alt="Operational AI briefing interface"
                width={1400}
                height={980}
                className="h-auto w-full rounded-[22px]"
              />
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {useCases.map((item) => (
                <div key={item.label} className="rounded-[22px] border border-white/[0.06] bg-white/[0.02] px-4 py-4">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-slate-ghost">{item.label}</div>
                  <div className="mt-2 font-display text-[22px] font-black tracking-[-0.03em] text-white">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
