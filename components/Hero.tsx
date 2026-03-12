"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center section-padding pt-28 pb-20 overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-radial-glow rounded-full pointer-events-none" />
      <div className="absolute top-[25%] left-[30%] w-[400px] h-[400px] bg-radial-magenta rounded-full pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 pointer-events-none" />

      <div
        className="relative z-10 max-w-[900px] mx-auto"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(32px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Announcement pill */}
        <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full border border-cyan-electric/20 bg-cyan-electric/[0.04] mb-10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-electric opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-electric" />
          </span>
          <span className="text-cyan-electric text-[13px] font-display font-medium tracking-wide">
            Now Live — Spectra Agentic Platform v3.0
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-black text-[clamp(44px,7.5vw,96px)] leading-[0.95] tracking-[-0.045em] text-white mb-8">
          Intelligence
          <br />
          that{" "}
          <span className="text-gradient-spectrum">transforms</span>
          <br />
          <span className="text-slate-mist/70">enterprise</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl leading-relaxed text-slate-mist max-w-[580px] mx-auto mb-12 font-body">
          Unifying agentic reasoning, generative models, and predictive ML into
          one platform — autonomous AI solutions across every industry vertical.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#demo"
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-[15px] font-display font-bold bg-gradient-to-r from-cyan-electric via-[#5bf0ff] to-cyan-electric text-obsidian-950 hover:shadow-[0_0_40px_rgba(0,240,255,0.25)] transition-all duration-400 hover:-translate-y-0.5"
          >
            Request Demo
            <span className="group-hover:translate-x-1 transition-transform duration-300 text-lg">
              →
            </span>
          </Link>
          <Link
            href="#platform"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-full text-[15px] font-display font-semibold text-cyan-electric border border-cyan-electric/25 hover:bg-cyan-electric/[0.06] hover:border-cyan-electric/40 transition-all duration-300"
          >
            Explore Platform
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30">
        <div className="w-[1px] h-10 bg-gradient-to-b from-cyan-electric/60 to-transparent" />
      </div>
    </section>
  );
}
