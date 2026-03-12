import Link from "next/link";
import { Check, ShieldCheck } from "lucide-react";
import SubPageShell from "@/components/SubPageShell";

const plans = [
  {
    name: "Pilot",
    price: "$2,500",
    period: "/month",
    summary: "For teams validating one governed workflow in production.",
    cta: "Start a pilot",
    highlight: false,
    features: [
      "Up to 3 production workflows",
      "250k inferences per month",
      "5 agent workspaces",
      "Architecture review",
      "Email support",
    ],
  },
  {
    name: "Scale",
    price: "$9,000",
    period: "/month",
    summary: "For business units moving multiple workflows onto one platform.",
    cta: "Talk to sales",
    highlight: true,
    features: [
      "Unlimited internal users",
      "Multi-agent orchestration",
      "RAG and predictive pipelines",
      "SSO and audit logs",
      "Priority support",
      "Deployment advisory",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    summary: "For regulated environments and multi-region deployments.",
    cta: "Design my rollout",
    highlight: false,
    features: [
      "Private or on-prem deployment",
      "Dedicated VPC and data residency",
      "Advanced policy enforcement",
      "Custom SLA and support model",
      "Security review package",
    ],
  },
];

const faq = [
  "Can we start with one business unit and expand later?",
  "Do you support private cloud or on-prem deployment?",
  "How do you handle model governance and approvals?",
  "What integrations are available out of the box?",
];

export default function PricingPage() {
  return (
    <SubPageShell>
      <section className="section-padding pb-24 md:pb-32">
        <div className="section-shell">
          <div className="max-w-[800px]">
            <p className="section-eyebrow">Pricing</p>
            <h1 className="section-title mt-4 max-w-[12ch]">Commercials built for staged enterprise adoption.</h1>
            <p className="section-copy mt-5 max-w-[44rem]">
              Start with a pilot tied to one measurable workflow, then expand into shared agentic, generative, and predictive capabilities as the business proves value.
            </p>
          </div>

          <div className="mt-12 grid gap-5 xl:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`glass-card rounded-[30px] p-7 ${plan.highlight ? "surface-outline border-cyan-electric/20" : ""}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-electric">
                      {plan.name}
                    </p>
                    <h2 className="mt-3 font-display text-[42px] font-black tracking-[-0.05em] text-white">
                      {plan.price}
                      <span className="ml-1 text-[16px] font-semibold text-slate-mist">{plan.period}</span>
                    </h2>
                  </div>
                  {plan.highlight && (
                    <span className="rounded-full bg-cyan-electric/12 px-3 py-1 text-[11px] font-display font-bold uppercase tracking-[0.16em] text-cyan-electric">
                      Most common
                    </span>
                  )}
                </div>

                <p className="mt-5 text-[15px] leading-8 text-slate-mist">{plan.summary}</p>
                <Link href="/#demo" className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3.5 font-display text-[14px] font-bold ${plan.highlight ? "button-primary" : "button-secondary"}`}>
                  {plan.cta}
                </Link>

                <div className="mt-7 space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex gap-3 rounded-[18px] border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[14px] text-slate-mist">
                      <Check size={16} className="mt-0.5 shrink-0 text-cyan-electric" />
                      {feature}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="glass-card mt-12 grid gap-6 rounded-[30px] p-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div>
              <p className="section-eyebrow">Included in every plan</p>
              <h2 className="mt-4 font-display text-[32px] font-black tracking-[-0.04em] text-white">
                Security, governance, and rollout support are not add-ons.
              </h2>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {faq.map((item) => (
                  <div key={item} className="rounded-[18px] border border-white/[0.06] bg-white/[0.02] px-4 py-4 text-[14px] text-slate-mist">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-white/[0.06] bg-[#071222] p-6">
              <ShieldCheck className="text-cyan-electric" size={24} />
              <h3 className="mt-4 font-display text-[24px] font-black tracking-[-0.03em] text-white">Need procurement support?</h3>
              <p className="mt-3 text-[14px] leading-7 text-slate-mist">
                We can provide security documentation, architecture diagrams, and scope assumptions before your first stakeholder review.
              </p>
              <Link href="/#demo" className="button-secondary mt-6 w-full">
                Request a briefing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
