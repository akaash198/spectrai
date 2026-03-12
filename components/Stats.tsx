"use client";

import { useCounter } from "@/lib/hooks";

function StatItem({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const { ref, count } = useCounter(value);

  return (
    <div className="text-center px-4 md:px-8">
      <div className="font-display font-black text-[48px] md:text-[60px] tracking-[-0.04em] leading-none text-gradient-cyan">
        <span ref={ref}>
          {count % 1 !== 0 ? count.toFixed(1) : count.toLocaleString()}
        </span>
        <span>{suffix}</span>
      </div>
      <p className="mt-3 text-[13px] md:text-[14px] text-slate-ghost font-body">
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  const stats = [
    { value: 2.5, suffix: "B+", label: "AI predictions daily" },
    { value: 250, suffix: "+", label: "Enterprise deployments" },
    { value: 99, suffix: ".7%", label: "Platform uptime SLA" },
    { value: 26, suffix: "x", label: "Faster development" },
  ];

  return (
    <section className="relative z-10 py-20 md:py-24 section-padding">
      <div className="max-w-[1100px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-6">
        {stats.map((s, i) => (
          <StatItem key={i} value={s.value} suffix={s.suffix} label={s.label} />
        ))}
      </div>
    </section>
  );
}
