"use client";

import { useInView } from "@/lib/hooks";
import { clsx } from "clsx";
import Link from "next/link";

export default function CTA() {
  const { ref, inView } = useInView();

  return (
    <section id="demo" ref={ref} className="relative z-10 py-24 md:py-32 section-padding">
      <div
        className={clsx(
          "max-w-[860px] mx-auto glass-card glow-border rounded-[32px] p-10 md:p-16 text-center relative overflow-hidden transition-all duration-700",
          inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}
      >
        {/* Top glow */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-radial-glow pointer-events-none opacity-60" />

        <div className="relative z-10">
          <h2 className="font-display font-black text-[32px] md:text-[48px] tracking-[-0.035em] leading-[1.1] text-white mb-6">
            Ready to transform
            <br />
            your enterprise?
          </h2>
          <p className="text-[16px] md:text-[18px] text-slate-mist leading-relaxed max-w-[480px] mx-auto mb-10">
            Join 250+ enterprises deploying AI at scale. Start with a pilot and
            see results in weeks.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#"
              className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-[15px] font-display font-bold bg-gradient-to-r from-cyan-electric via-[#5bf0ff] to-cyan-electric text-obsidian-950 hover:shadow-[0_0_40px_rgba(0,240,255,0.25)] transition-all duration-400 hover:-translate-y-0.5"
            >
              Schedule a Demo
              <span className="group-hover:translate-x-1 transition-transform text-lg">
                →
              </span>
            </Link>
            <Link
              href="#customers"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-[15px] font-display font-semibold text-slate-mist border border-white/[0.08] hover:bg-white/[0.03] transition-all"
            >
              Read Case Studies
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
