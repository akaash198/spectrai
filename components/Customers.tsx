"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";
import { useInView } from "@/lib/hooks";

const studies = [
  {
    industry: "Energy",
    company: "Global Energy Corp",
    result: "34% lower maintenance cost",
    body: "Spectra ingested 8.2 million sensor readings per day across 47 offshore assets and shifted field teams from reactive work to prioritized action queues.",
    metrics: ["$12.4M annual savings", "14-day failure warning", "2.1% false positive rate"],
    color: "#ff9f57",
  },
  {
    industry: "Manufacturing",
    company: "Nordic Manufacturing Group",
    result: "6 weeks from concept to production",
    body: "The team replaced fragmented pilots with one governed ML and agentic workflow stack spanning demand, quality, and maintenance operations.",
    metrics: ["26x faster release cycle", "+8.3% plant throughput", "14 factories connected"],
    color: "#52e3ff",
  },
  {
    industry: "Financial Services",
    company: "Pacific Financial Holdings",
    result: "$2.1M fraud exposure prevented",
    body: "A grounded reasoning workflow triaged suspicious transactions, summarized evidence, and routed only high-confidence cases to human investigators.",
    metrics: ["96.7% precision", "62% analyst time saved", "Real-time case generation"],
    color: "#7b61ff",
  },
];

export default function Customers() {
  const { ref, inView } = useInView();

  return (
    <section id="customers" ref={ref} className="section-padding relative z-10 py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-eyebrow">Case studies</p>
            <h2 className="section-title mt-4 max-w-[12ch]">Measured results in real operations.</h2>
          </div>
          <Link href="/case-studies" className="button-secondary w-fit">
            Read all case studies
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 xl:grid-cols-3">
          {studies.map((study, index) => (
            <article
              key={study.company}
              className={clsx(
                "glass-card glass-card-hover rounded-[30px] p-7 transition-all duration-700",
                inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              )}
              style={{ transitionDelay: `${80 + index * 70}ms` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full px-3 py-1 text-[11px] font-display font-bold uppercase tracking-[0.18em]" style={{ backgroundColor: `${study.color}14`, color: study.color }}>
                  {study.industry}
                </span>
                <span className="text-[12px] text-slate-ghost">{study.company}</span>
              </div>

              <h3 className="mt-5 font-display text-[30px] font-black leading-[1.04] tracking-[-0.04em] text-white">
                {study.result}
              </h3>
              <p className="mt-4 text-[15px] leading-8 text-slate-mist">{study.body}</p>

              <div className="mt-6 space-y-3">
                {study.metrics.map((metric) => (
                  <div key={metric} className="rounded-[18px] border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[13px] text-white/78">
                    {metric}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
