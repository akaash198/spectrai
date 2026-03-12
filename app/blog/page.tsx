import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SubPageShell from "@/components/SubPageShell";

const posts = [
  {
    tag: "Research",
    date: "March 8, 2026",
    title: "Designing agentic workflows for high-consequence enterprise environments",
    excerpt: "How Spectra structures planning, approvals, and policy boundaries so autonomous systems stay useful and governable.",
  },
  {
    tag: "Engineering",
    date: "February 22, 2026",
    title: "How we keep inference below 100 ms at multi-billion prediction scale",
    excerpt: "A look at serving paths, fallback logic, and deployment patterns behind low-latency decision systems.",
  },
  {
    tag: "Product",
    date: "February 10, 2026",
    title: "Grounded generation beyond naive retrieval",
    excerpt: "Why multi-step retrieval, policy checks, and confidence signals matter in enterprise copilots.",
  },
  {
    tag: "Industry",
    date: "January 28, 2026",
    title: "What fast AI delivery looks like inside a manufacturing network",
    excerpt: "An operating model for moving from local pilots to shared infrastructure without losing plant-level control.",
  },
];

export default function BlogPage() {
  return (
    <SubPageShell>
      <section className="section-padding pb-24 md:pb-32">
        <div className="section-shell">
          <div className="max-w-[840px]">
            <p className="section-eyebrow">Research and blog</p>
            <h1 className="section-title mt-4 max-w-[12ch]">Notes from the product, research, and field teams.</h1>
            <p className="section-copy mt-5 max-w-[44rem]">
              Practical writing on governed AI systems, rollout strategy, and the technical tradeoffs behind production deployments.
            </p>
          </div>

          <div className="mt-12 space-y-4">
            {posts.map((post) => (
              <Link key={post.title} href="/docs" className="glass-card block rounded-[28px] p-6 transition-transform duration-200 hover:-translate-y-0.5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div className="max-w-[46rem]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-cyan-electric/12 px-3 py-1 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-cyan-electric">
                        {post.tag}
                      </span>
                      <span className="text-[12px] text-slate-ghost">{post.date}</span>
                    </div>
                    <h2 className="mt-4 font-display text-[28px] font-black tracking-[-0.04em] text-white">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-8 text-slate-mist">{post.excerpt}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-[14px] font-display font-semibold text-cyan-electric">
                    Read article
                    <ArrowRight size={15} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
