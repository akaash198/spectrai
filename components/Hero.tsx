"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles, TimerReset } from "lucide-react";

const proofItems = [
  { label: "Production in", value: "6 weeks" },
  { label: "Latency", value: "23 ms" },
  { label: "Governed actions", value: "100%" },
];

const trustPoints = [
  { icon: ShieldCheck, text: "SOC 2 workflows" },
  { icon: TimerReset, text: "24/7 model operations" },
  { icon: Sparkles, text: "Agentic + ML + GenAI" },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="section-padding relative overflow-hidden pt-28 md:pt-32">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="bg-radial-glow pointer-events-none absolute left-[-8%] top-[12%] h-[32rem] w-[32rem] rounded-full opacity-70" />
      <div className="bg-radial-magenta pointer-events-none absolute right-[-6%] top-[18%] h-[26rem] w-[26rem] rounded-full opacity-60" />

      <div className="section-shell relative z-10 grid min-h-[calc(100vh-7rem)] items-center gap-14 py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(460px,0.95fr)] lg:py-16">
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(28px)",
            transition: "all 800ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <div className="status-pill mb-7">
            <span className="pulse-ring inline-flex h-2.5 w-2.5 rounded-full bg-cyan-electric" />
            Now live: multi-agent command center v3.0
          </div>

          <h1 className="max-w-[760px] font-display text-[clamp(3.2rem,7.2vw,6.7rem)] font-black leading-[0.92] tracking-[-0.065em] text-white">
            Enterprise AI
            <br />
            that moves from
            <br />
            <span className="text-gradient-spectrum">prediction to action</span>
          </h1>

          <p className="mt-7 max-w-[640px] text-[16px] leading-8 text-slate-mist md:text-[19px]">
            Spectra unifies agentic reasoning, generative intelligence, predictive analytics, and governed automation into one operating layer for critical enterprise workflows.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/#demo" className="button-primary min-w-[190px]">
              Request a demo
              <ArrowRight size={16} />
            </Link>
            <Link href="/case-studies" className="button-secondary min-w-[190px]">
              View case studies
            </Link>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {proofItems.map((item) => (
              <div key={item.label} className="glass-card rounded-[24px] px-5 py-4">
                <div className="font-display text-[27px] font-black tracking-[-0.04em] text-white">
                  {item.value}
                </div>
                <div className="mt-1 text-[12px] uppercase tracking-[0.18em] text-slate-ghost">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {trustPoints.map(({ icon: Icon, text }) => (
              <div key={text} className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[12px] text-slate-mist">
                <Icon size={14} className="text-cyan-electric" />
                {text}
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(28px)",
            transition: "all 900ms cubic-bezier(0.16, 1, 0.3, 1) 140ms",
          }}
        >
          <div className="surface-outline glass-card floating-slow relative overflow-hidden rounded-[34px] p-4 md:p-5">
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-cyan-electric/10 to-transparent" />
            <div className="rounded-[26px] border border-white/[0.06] bg-[#061121] p-2">
              <Image
                src="/images/hero-dashboard.svg"
                alt="Spectra command center dashboard"
                width={1600}
                height={1200}
                priority
                className="h-auto w-full rounded-[22px]"
              />
            </div>
            <div className="absolute bottom-8 left-8 right-8 grid gap-3 md:grid-cols-3">
              <div className="glass-dark rounded-[22px] px-4 py-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-ghost">Active agents</div>
                <div className="mt-1 font-display text-[28px] font-black tracking-[-0.04em] text-white">847</div>
              </div>
              <div className="glass-dark rounded-[22px] px-4 py-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-ghost">Model accuracy</div>
                <div className="mt-1 font-display text-[28px] font-black tracking-[-0.04em] text-gradient-cyan">96.2%</div>
              </div>
              <div className="glass-dark rounded-[22px] px-4 py-4">
                <div className="text-[11px] uppercase tracking-[0.18em] text-slate-ghost">Action response</div>
                <div className="mt-1 font-display text-[28px] font-black tracking-[-0.04em] text-white">2.4 sec</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
