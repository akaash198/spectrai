"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { clsx } from "clsx";

const navLinks = [
  {
    label: "Platform",
    href: "#platform",
    children: [
      { label: "Agentic AI", href: "#platform" },
      { label: "Generative AI", href: "#platform" },
      { label: "Predictive ML", href: "#platform" },
      { label: "AI Applications", href: "#platform" },
    ],
  },
  { label: "Solutions", href: "#solutions" },
  { label: "Industries", href: "#industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Customers", href: "#customers" },
  { label: "Research", href: "/blog" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={clsx(
          "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
          scrolled
            ? "bg-obsidian-950/90 backdrop-blur-2xl border-b border-white/[0.04] shadow-2xl shadow-black/30"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1400px] mx-auto section-padding flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-electric via-[#7b61ff] to-magenta-hot opacity-90 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 rounded-lg flex items-center justify-center">
                <span className="text-obsidian-950 font-display font-black text-lg leading-none">
                  S
                </span>
              </div>
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">
              SPECTRA
              <span className="text-cyan-electric ml-1">AI</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() =>
                  link.children && setDropdown(link.label)
                }
                onMouseLeave={() => setDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={clsx(
                    "flex items-center gap-1.5 px-4 py-2 rounded-lg text-[14px] font-medium transition-colors duration-200",
                    "text-slate-mist hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown className="w-3.5 h-3.5 opacity-50" />
                  )}
                </Link>

                {/* Dropdown */}
                {link.children && dropdown === link.label && (
                  <div className="absolute top-full left-0 pt-2 animate-fade-in">
                    <div className="glass-card rounded-xl p-2 min-w-[200px] shadow-2xl shadow-black/40">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2.5 rounded-lg text-[13px] text-slate-mist hover:text-white hover:bg-white/[0.04] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/docs"
              className="hidden md:inline-flex text-[13px] font-medium text-slate-mist hover:text-white transition-colors px-4 py-2"
            >
              Docs
            </Link>
            <Link
              href="#demo"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold bg-gradient-to-r from-cyan-electric to-[#7b61ff] text-obsidian-950 hover:shadow-lg hover:shadow-cyan-electric/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              Get Started
              <span className="text-base">→</span>
            </Link>

            <button
              className="lg:hidden p-2 rounded-lg text-slate-mist hover:text-white hover:bg-white/[0.04] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={clsx(
          "fixed inset-0 z-[99] bg-obsidian-950/95 backdrop-blur-3xl transition-all duration-500 lg:hidden",
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-3xl font-display font-bold text-white/80 hover:text-cyan-electric transition-colors"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#demo"
            onClick={() => setMobileOpen(false)}
            className="mt-6 px-8 py-3 rounded-full text-lg font-semibold bg-gradient-to-r from-cyan-electric to-[#7b61ff] text-obsidian-950"
          >
            Get Started →
          </Link>
        </div>
      </div>
    </>
  );
}
