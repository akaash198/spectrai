"use client";

import { useCounter } from "@/lib/hooks";

const stats = [
  { value: 2.5, suffix: "B+", label: "Automated decisions per day" },
  { value: 250, suffix: "+", label: "Enterprise deployments" },
  { value: 99, suffix: ".97%", label: "Platform uptime" },
  { value: 26, suffix: "x", label: "Faster workflow delivery" },
];

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, count } = useCounter(value);

  return (
    <div className="glass-card rounded-[26px] px-6 py-7 text-left">
      <div className="font-display text-[44px] font-black leading-none tracking-[-0.05em] text-gradient-cyan md:text-[58px]">
        <span ref={ref}>{count % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()}</span>
        {suffix}
      </div>
      <p className="mt-3 max-w-[180px] text-[13px] uppercase tracking-[0.16em] text-slate-ghost">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="section-padding relative z-10 py-10 md:py-14">
      <div className="section-shell grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
