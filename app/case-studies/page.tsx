import SubPageShell from "@/components/SubPageShell";

const studies = [
  {
    sector: "Energy",
    company: "Global Energy Corp",
    title: "34% maintenance cost reduction across offshore assets",
    body: "Spectra unified sensor telemetry, work orders, engineering notes, and contractor schedules to prioritize interventions before failures occurred.",
    metrics: [
      { label: "Annual savings", value: "$12.4M" },
      { label: "Assets connected", value: "47" },
      { label: "Warning lead time", value: "14 days" },
    ],
  },
  {
    sector: "Manufacturing",
    company: "Nordic Manufacturing Group",
    title: "From fragmented pilots to a plant-wide operating model in 6 weeks",
    body: "The operations team deployed shared feature pipelines, governed model rollout, and agent-assisted triage across fourteen factories without changing plant workflows.",
    metrics: [
      { label: "Factories", value: "14" },
      { label: "Release speed", value: "26x" },
      { label: "Throughput uplift", value: "+8.3%" },
    ],
  },
  {
    sector: "Financial services",
    company: "Pacific Financial Holdings",
    title: "$2.1M potential fraud exposure prevented in the first quarter",
    body: "A grounded reasoning workflow assembled evidence, summarized case context, and routed only high-confidence events to analysts for review.",
    metrics: [
      { label: "Precision", value: "96.7%" },
      { label: "Analyst time saved", value: "62%" },
      { label: "Triage latency", value: "Real-time" },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <SubPageShell>
      <section className="section-padding pb-24 md:pb-32">
        <div className="section-shell">
          <div className="max-w-[800px]">
            <p className="section-eyebrow">Case studies</p>
            <h1 className="section-title mt-4 max-w-[12ch]">Proof from production environments.</h1>
            <p className="section-copy mt-5 max-w-[44rem]">
              Each engagement starts with one operational problem, a short integration cycle, and a clear success metric the business already understands.
            </p>
          </div>

          <div className="mt-12 space-y-5">
            {studies.map((study) => (
              <article key={study.company} className="glass-card rounded-[32px] p-7 md:p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-[42rem]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-cyan-electric/12 px-3 py-1 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-cyan-electric">
                        {study.sector}
                      </span>
                      <span className="text-[13px] text-slate-ghost">{study.company}</span>
                    </div>
                    <h2 className="mt-5 font-display text-[32px] font-black leading-[1.08] tracking-[-0.04em] text-white">
                      {study.title}
                    </h2>
                    <p className="mt-4 text-[15px] leading-8 text-slate-mist">{study.body}</p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 lg:w-[380px] lg:grid-cols-1">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-[22px] border border-white/[0.06] bg-white/[0.02] px-5 py-4">
                        <div className="font-display text-[28px] font-black tracking-[-0.04em] text-gradient-cyan">{metric.value}</div>
                        <div className="mt-1 text-[12px] uppercase tracking-[0.16em] text-slate-ghost">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
