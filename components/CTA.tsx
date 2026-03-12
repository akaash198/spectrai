"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, ShieldCheck, Sparkles, TimerReset } from "lucide-react";
import { clsx } from "clsx";
import { useInView } from "@/lib/hooks";

const benefits = [
  "30-minute architecture review",
  "Pilot scope and ROI model",
  "Integration and security checklist",
  "Recommended deployment path",
];

const commitments = [
  { icon: ShieldCheck, label: "Security review ready" },
  { icon: TimerReset, label: "Pilot plan in 5 business days" },
  { icon: Sparkles, label: "Dedicated solutions architect" },
];

export default function CTA() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", company: "", useCase: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "Unable to submit request.");
      }

      setStatus("success");
      setMessage(payload.message || "Demo request received.");
      setForm({ name: "", email: "", company: "", useCase: "" });
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit request.");
    }
  };

  return (
    <section id="demo" ref={ref} className="section-padding relative z-10 py-24 md:py-32">
      <div
        className={clsx(
          "section-shell surface-outline glass-card overflow-hidden rounded-[36px] p-6 transition-all duration-700 md:p-8",
          inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        )}
      >
        <div className="bg-radial-glow pointer-events-none absolute right-[-12%] top-[-18%] h-[24rem] w-[24rem] rounded-full opacity-70" />
        <div className="relative z-10 grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.82fr)]">
          <div className="rounded-[30px] border border-white/[0.06] bg-[#071222] p-6 md:p-8">
            <p className="section-eyebrow">Book a demo</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1.04] tracking-[-0.05em] text-white">
              Bring one high-value workflow into production.
            </h2>
            <p className="mt-5 max-w-[38rem] text-[15px] leading-8 text-slate-mist">
              Tell us what you are trying to automate or improve. We will map the workflow, identify the required systems, and propose a pilot structure your team can execute.
            </p>

            <div className="mt-7 space-y-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3 rounded-[18px] border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[14px] text-slate-mist">
                  <CheckCircle2 size={18} className="shrink-0 text-cyan-electric" />
                  {benefit}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {commitments.map(({ icon: Icon, label }) => (
                <div key={label} className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[12px] text-slate-mist">
                  <Icon size={14} className="text-cyan-electric" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={submit} className="rounded-[30px] border border-white/[0.06] bg-[#050d1c] p-6 md:p-8">
            <div className="grid gap-4">
              <label className="grid gap-2 text-[12px] font-display font-semibold uppercase tracking-[0.16em] text-slate-ghost">
                Name
                <input
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="rounded-[18px] border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-[14px] text-white outline-none transition-colors placeholder:text-slate-ghost/50 focus:border-cyan-electric/50"
                  placeholder="Alex Morgan"
                  required
                />
              </label>

              <label className="grid gap-2 text-[12px] font-display font-semibold uppercase tracking-[0.16em] text-slate-ghost">
                Work email
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="rounded-[18px] border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-[14px] text-white outline-none transition-colors placeholder:text-slate-ghost/50 focus:border-cyan-electric/50"
                  placeholder="alex@company.com"
                  required
                />
              </label>

              <label className="grid gap-2 text-[12px] font-display font-semibold uppercase tracking-[0.16em] text-slate-ghost">
                Company
                <input
                  value={form.company}
                  onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
                  className="rounded-[18px] border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-[14px] text-white outline-none transition-colors placeholder:text-slate-ghost/50 focus:border-cyan-electric/50"
                  placeholder="Your company"
                  required
                />
              </label>

              <label className="grid gap-2 text-[12px] font-display font-semibold uppercase tracking-[0.16em] text-slate-ghost">
                Use case
                <textarea
                  value={form.useCase}
                  onChange={(event) => setForm((current) => ({ ...current, useCase: event.target.value }))}
                  className="min-h-[140px] rounded-[18px] border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-[14px] text-white outline-none transition-colors placeholder:text-slate-ghost/50 focus:border-cyan-electric/50"
                  placeholder="Predictive maintenance, risk triage, planning automation, knowledge assistant..."
                  required
                />
              </label>
            </div>

            <button type="submit" disabled={status === "loading"} className="button-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70">
              {status === "loading" ? "Submitting..." : "Request my demo"}
            </button>

            <p className="mt-4 text-[12px] leading-6 text-slate-ghost">
              By submitting, you agree that Spectra can contact you about the requested demo and related enterprise product information.
            </p>

            {(status === "success" || status === "error") && (
              <div
                className={clsx(
                  "mt-5 rounded-[18px] px-4 py-3 text-[13px]",
                  status === "success"
                    ? "border border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border border-rose-400/20 bg-rose-400/10 text-rose-200"
                )}
              >
                {message}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
