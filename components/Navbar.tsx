"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { useActiveSection } from "@/lib/hooks";

const sectionLinks = [
  { label: "Platform", href: "/#platform", id: "platform" },
  { label: "Solutions", href: "/#solutions", id: "solutions" },
  { label: "Industries", href: "/#industries", id: "industries" },
  { label: "Customers", href: "/#customers", id: "customers" },
];

const resourceLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Docs", href: "/docs" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(sectionLinks.map((link) => link.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const allLinks = useMemo(() => [...sectionLinks, ...resourceLinks], []);

  return (
    <>
      <nav
        className={clsx(
          "fixed inset-x-0 top-0 z-[100] transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.06] bg-[#07101f]/82 backdrop-blur-2xl"
            : "bg-transparent"
        )}
      >
        <div className="section-padding">
          <div className="section-shell flex h-[78px] items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-electric via-[#7b61ff] to-magenta-hot shadow-[0_12px_32px_rgba(82,227,255,0.16)]">
                <span className="font-display text-lg font-black leading-none text-[#041018]">S</span>
              </div>
              <div>
                <div className="font-display text-[12px] font-semibold uppercase tracking-[0.28em] text-white/38">
                  Spectra
                </div>
                <div className="font-display text-[21px] font-black tracking-[-0.04em] text-white">
                  AI
                </div>
              </div>
            </Link>

            <div className="hidden xl:flex items-center gap-1 rounded-full border border-white/[0.06] bg-white/[0.03] p-1.5">
              {sectionLinks.map((link) => {
                const active = isHome && activeSection === link.id;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={clsx(
                      "rounded-full px-4 py-2 text-[13px] font-display font-semibold transition-colors",
                      active
                        ? "bg-white/[0.08] text-white"
                        : "text-slate-mist hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-1.5">
              {resourceLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={clsx(
                      "rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors",
                      active ? "text-white" : "text-slate-mist hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link href="/#demo" className="button-primary px-5 py-3 text-[13px]">
                Book Demo
                <ArrowUpRight size={15} />
              </Link>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-slate-mist transition-colors hover:text-white lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={clsx(
          "fixed inset-0 z-[95] bg-[#050816]/96 px-6 pb-8 pt-24 backdrop-blur-2xl transition-all duration-300 lg:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="mx-auto flex h-full max-w-md flex-col justify-between gap-10">
          <div className="space-y-3">
            {allLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="glass-card block rounded-3xl px-5 py-4 font-display text-[18px] font-semibold text-white/88"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="glass-card rounded-[28px] p-6">
            <p className="text-[11px] font-display font-bold uppercase tracking-[0.22em] text-cyan-electric">
              Deployment path
            </p>
            <h3 className="mt-3 font-display text-[26px] font-black tracking-[-0.04em] text-white">
              Pilot in 30 days.
            </h3>
            <p className="mt-3 text-[14px] leading-7 text-slate-mist">
              Start with one critical workflow, integrate existing systems, and scale after measurable ROI.
            </p>
            <Link href="/#demo" onClick={() => setMobileOpen(false)} className="button-primary mt-5 w-full">
              Talk to an architect
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
