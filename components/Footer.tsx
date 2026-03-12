"use client";

import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Agentic AI", href: "#" },
      { label: "Generative AI", href: "#" },
      { label: "Predictive ML", href: "#" },
      { label: "AI Applications", href: "#" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Supply Chain", href: "#" },
      { label: "Energy Management", href: "#" },
      { label: "Fraud Detection", href: "#" },
      { label: "Predictive Maintenance", href: "#" },
      { label: "Customer Intelligence", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/docs" },
      { label: "Blog", href: "/blog" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Research Papers", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Trust Center", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.04] section-padding pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20 mb-14">
          {/* Brand */}
          <div className="lg:max-w-[260px]">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-electric to-[#7b61ff] flex items-center justify-center">
                <span className="text-obsidian-950 font-display font-black text-sm">
                  S
                </span>
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                SPECTRA
                <span className="text-cyan-electric ml-1">AI</span>
              </span>
            </div>
            <p className="text-[14px] text-slate-ghost leading-relaxed mb-6">
              Enterprise AI that sees the full spectrum — from prediction to
              autonomous action.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-xl border border-white/[0.06] flex items-center justify-center text-slate-ghost hover:text-cyan-electric hover:border-cyan-electric/20 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] font-display font-bold tracking-[0.12em] uppercase text-white/60 mb-4">
                  {col.title}
                </p>
                <div className="space-y-2.5">
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="block text-[13px] text-slate-ghost hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/[0.04] gap-4">
          <p className="text-[12px] text-slate-ghost/60">
            © 2026 Spectra AI, Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Security", "Status"].map((l) => (
              <Link
                key={l}
                href="#"
                className="text-[12px] text-slate-ghost/60 hover:text-slate-mist transition-colors"
              >
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
