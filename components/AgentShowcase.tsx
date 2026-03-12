"use client";

import { useInView } from "@/lib/hooks";
import { clsx } from "clsx";
import Link from "next/link";
import { Bot, Paperclip, ArrowUp } from "lucide-react";

export default function AgentShowcase() {
  const { ref, inView } = useInView();

  return (
    <section
      id="solutions"
      ref={ref}
      className="relative z-10 py-24 md:py-32 section-padding overflow-hidden"
    >
      {/* Bg accent */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-radial-magenta rounded-full pointer-events-none opacity-50" />

      <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
        {/* Left copy */}
        <div
          className={clsx(
            "flex-1 transition-all duration-700 delay-100",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <p className="text-[11px] font-display font-semibold tracking-[0.2em] uppercase text-magenta-hot mb-4">
            Meet Spectra Agent
          </p>
          <h2 className="font-display font-black text-[36px] md:text-[52px] tracking-[-0.035em] leading-[1.05] text-white mb-7">
            Your enterprise
            <br />
            <span className="text-slate-mist/60">co-pilot</span>
          </h2>
          <p className="text-[17px] leading-[1.8] text-slate-mist mb-10 max-w-[480px]">
            Spectra Agent combines deep reasoning with real-time access to your
            enterprise data. Ask complex questions, trigger workflows, and get
            grounded answers with full citation trails — all through natural
            conversation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#demo"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[14px] font-display font-bold bg-gradient-to-r from-magenta-hot to-[#ff5c9a] text-white hover:shadow-[0_0_32px_rgba(255,45,123,0.25)] transition-all duration-400 hover:-translate-y-0.5"
            >
              Try Spectra Agent
              <span className="group-hover:translate-x-1 transition-transform text-lg">
                →
              </span>
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14px] font-display font-semibold text-slate-mist border border-white/[0.08] hover:bg-white/[0.03] transition-all"
            >
              View API Docs
            </Link>
          </div>
        </div>

        {/* Right — Chat Interface Mock */}
        <div
          className={clsx(
            "flex-1 w-full max-w-[500px] transition-all duration-700 delay-300",
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="glass-card rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
            {/* Chat header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.04]">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-electric to-[#7b61ff] flex items-center justify-center">
                <Bot size={16} className="text-obsidian-950" />
              </div>
              <div>
                <span className="block text-[14px] font-display font-semibold text-white">
                  Spectra Agent
                </span>
                <span className="block text-[11px] text-slate-ghost font-mono">
                  12 data sources connected
                </span>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-400/80 font-mono">
                  Live
                </span>
              </div>
            </div>

            {/* Chat body */}
            <div className="p-5 space-y-4">
              {/* User message */}
              <div className="flex justify-end">
                <div className="max-w-[85%] bg-cyan-electric/[0.08] border border-cyan-electric/[0.1] rounded-2xl rounded-br-md px-5 py-3.5">
                  <p className="text-[13px] text-white/90 leading-relaxed">
                    What caused the 23% spike in equipment failures across our
                    Gulf Coast facilities last quarter?
                  </p>
                </div>
              </div>

              {/* Agent thinking */}
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-lg bg-[#7b61ff]/20 flex items-center justify-center mt-1">
                  <Bot size={12} className="text-[#7b61ff]" />
                </div>
                <div className="flex-1 space-y-3">
                  <p className="text-[13px] text-white/80 leading-relaxed">
                    Analyzed{" "}
                    <span className="text-cyan-electric font-mono text-[12px]">
                      847
                    </span>{" "}
                    work orders and{" "}
                    <span className="text-cyan-electric font-mono text-[12px]">
                      12.4M
                    </span>{" "}
                    sensor readings across 3 facilities. Two root causes identified:
                  </p>

                  {/* Findings */}
                  <div className="space-y-2">
                    <div className="bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3">
                      <p className="text-[12px] text-white/80 leading-relaxed">
                        <span className="text-cyan-electric font-display font-bold mr-1.5">
                          01
                        </span>
                        Bearing degradation in Turbine Units 7–12 correlated
                        with humidity above 89%{" "}
                        <span className="text-slate-ghost font-mono text-[11px]">
                          (p&lt;0.001)
                        </span>
                      </p>
                    </div>
                    <div className="bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3">
                      <p className="text-[12px] text-white/80 leading-relaxed">
                        <span className="text-magenta-hot font-display font-bold mr-1.5">
                          02
                        </span>
                        Maintenance schedule deviation of{" "}
                        <span className="font-mono">14 days avg.</span> due to
                        contractor shortages
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-[11px] text-slate-ghost font-mono flex items-center gap-1.5">
                      <Paperclip size={10} />3 sources
                    </span>
                    <span className="text-[11px] text-emerald-400/70 font-mono">
                      94.2% confidence
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Input bar */}
            <div className="px-5 pb-5">
              <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-2xl px-4 py-3">
                <span className="flex-1 text-[13px] text-slate-ghost/50">
                  Ask Spectra anything...
                </span>
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-electric to-[#7b61ff] flex items-center justify-center cursor-pointer hover:shadow-lg hover:shadow-cyan-electric/20 transition-all">
                  <ArrowUp size={14} className="text-obsidian-950" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
