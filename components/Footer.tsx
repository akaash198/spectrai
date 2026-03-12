import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Agentic orchestration", href: "/#platform" },
      { label: "Grounded generation", href: "/#platform" },
      { label: "Predictive operations", href: "/#platform" },
      { label: "Vertical solutions", href: "/#platform" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Pricing", href: "/pricing" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/" },
      { label: "Contact", href: "mailto:hello@spectra.ai" },
      { label: "Trust center", href: "/docs" },
      { label: "Security", href: "/docs" },
    ],
  },
];

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "GitHub", href: "https://github.com", icon: Github },
];

export default function Footer() {
  return (
    <footer className="section-padding relative z-10 border-t border-white/[0.06] py-14 md:py-16">
      <div className="section-shell grid gap-12 lg:grid-cols-[minmax(260px,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-electric via-[#7b61ff] to-magenta-hot shadow-[0_12px_32px_rgba(82,227,255,0.16)]">
              <span className="font-display text-lg font-black leading-none text-[#041018]">S</span>
            </div>
            <div>
              <div className="font-display text-[13px] font-semibold uppercase tracking-[0.24em] text-white/40">
                Spectra
              </div>
              <div className="font-display text-[22px] font-black tracking-[-0.05em] text-white">
                AI
              </div>
            </div>
          </Link>

          <p className="mt-5 max-w-[24rem] text-[14px] leading-7 text-slate-mist">
            Spectra helps enterprise teams connect data, reasoning, and action through governed AI systems built for production.
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-slate-mist transition-colors hover:text-white"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <div className="text-[11px] font-display font-bold uppercase tracking-[0.22em] text-white/40">
                {column.title}
              </div>
              <div className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <Link key={link.label} href={link.href} className="block text-[14px] text-slate-mist transition-colors hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-shell mt-10 flex flex-col gap-4 border-t border-white/[0.06] pt-6 text-[12px] text-slate-ghost sm:flex-row sm:items-center sm:justify-between">
        <p>Copyright 2026 Spectra AI. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/docs" className="transition-colors hover:text-white">Security</Link>
          <Link href="/docs" className="transition-colors hover:text-white">Privacy</Link>
          <Link href="/docs" className="transition-colors hover:text-white">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
