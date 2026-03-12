"use client";

import { useState } from "react";
import { useInView } from "@/lib/hooks";
import { clsx } from "clsx";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Spectra's agentic platform reduced our predictive maintenance costs by 34% within the first quarter. The ROI was undeniable.",
    author: "Sarah Chen",
    role: "VP of Operations",
    company: "Global Energy Corp",
    metric: "34%",
    metricLabel: "cost reduction",
  },
  {
    quote:
      "We went from concept to production ML pipeline in 6 weeks instead of 6 months. The platform's AutoML and feature store are game-changers.",
    author: "Marcus Johansson",
    role: "Chief Data Officer",
    company: "Nordic Manufacturing Group",
    metric: "6 wks",
    metricLabel: "to production",
  },
  {
    quote:
      "The generative AI suite caught $2.1M in potential fraud that our legacy system missed entirely. Hallucination detection gives us confidence.",
    author: "Priya Kapoor",
    role: "Head of Risk",
    company: "Pacific Financial Holdings",
    metric: "$2.1M",
    metricLabel: "fraud prevented",
  },
];

export default function Customers() {
  const [active, setActive] = useState(0);
  const { ref, inView } = useInView();

  const next = () => setActive((a) => (a + 1) % testimonials.length);
  const prev = () =>
    setActive((a) => (a - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[active];

  return (
    <section
      id="customers"
      ref={ref}
      className="relative z-10 py-24 md:py-32 section-padding"
    >
      <div className="max-w-[1000px] mx-auto">
        <div
          className={clsx(
            "text-center mb-16 transition-all duration-700",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          <p className="text-[11px] font-display font-semibold tracking-[0.2em] uppercase text-cyan-electric mb-4">
            Customers
          </p>
          <h2 className="font-display font-black text-[36px] md:text-[52px] tracking-[-0.035em] leading-[1.05] text-white">
            Real impact, real results
          </h2>
        </div>

        <div
          className={clsx(
            "glass-card rounded-3xl p-8 md:p-14 relative transition-all duration-700 delay-200",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
        >
          {/* Ambient */}
          <div className="absolute top-0 right-0 w-[250px] h-[250px] bg-radial-glow rounded-full pointer-events-none opacity-40" />

          <div className="relative z-10 flex flex-col md:flex-row gap-10 md:gap-16 items-start">
            {/* Metric */}
            <div className="flex-shrink-0 text-center md:text-left">
              <div className="font-display font-black text-[56px] md:text-[72px] leading-none tracking-[-0.04em] text-gradient-cyan">
                {t.metric}
              </div>
              <p className="text-[13px] text-slate-ghost mt-2 font-display">
                {t.metricLabel}
              </p>
            </div>

            {/* Quote */}
            <div className="flex-1">
              <Quote
                size={28}
                className="text-cyan-electric/20 mb-4"
                strokeWidth={1.5}
              />
              <blockquote className="text-[18px] md:text-[20px] leading-[1.7] text-white/85 font-body mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div>
                <p className="font-display font-semibold text-[15px] text-white">
                  {t.author}
                </p>
                <p className="text-[13px] text-slate-ghost mt-0.5">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.04]">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={clsx(
                    "h-1.5 rounded-full transition-all duration-300",
                    active === i
                      ? "w-8 bg-cyan-electric"
                      : "w-4 bg-white/10 hover:bg-white/20"
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-xl border border-white/[0.06] flex items-center justify-center text-slate-ghost hover:text-white hover:bg-white/[0.04] transition-all"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-xl border border-white/[0.06] flex items-center justify-center text-slate-ghost hover:text-white hover:bg-white/[0.04] transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
