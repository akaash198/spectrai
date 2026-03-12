import Link from "next/link";
import { ArrowRight, Blocks, BookOpen, LockKeyhole, PlugZap, TerminalSquare } from "lucide-react";
import SubPageShell from "@/components/SubPageShell";

const sections = [
  {
    icon: BookOpen,
    title: "Quick start",
    body: "Deploy a pilot workflow with agent orchestration, retrieval, and observability in under a day.",
  },
  {
    icon: TerminalSquare,
    title: "API reference",
    body: "REST and SDK documentation for agents, workflows, evaluations, and governance controls.",
  },
  {
    icon: PlugZap,
    title: "Integrations",
    body: "Connect Snowflake, Databricks, SAP, ServiceNow, Slack, and event streams.",
  },
  {
    icon: Blocks,
    title: "Workflow recipes",
    body: "Proven patterns for triage, planning, document reasoning, and operations automation.",
  },
  {
    icon: LockKeyhole,
    title: "Security and IAM",
    body: "SSO, RBAC, audit trails, secret management, and environment separation guidance.",
  },
];

const code = `import spectra

client = spectra.Client(api_key="sk-live-...")
workflow = client.workflows.create(
    name="maintenance-triage",
    mode="agentic",
    data_sources=["snowflake", "service_now", "iot_stream"],
)

result = workflow.run(
    prompt="Which compressors need intervention in the next 14 days?"
)

print(result.summary)
print(result.recommended_actions)`;

export default function DocsPage() {
  return (
    <SubPageShell>
      <section className="section-padding pb-24 md:pb-32">
        <div className="section-shell">
          <div className="max-w-[820px]">
            <p className="section-eyebrow">Docs</p>
            <h1 className="section-title mt-4 max-w-[11ch]">Build governed enterprise workflows with Spectra.</h1>
            <p className="section-copy mt-5 max-w-[46rem]">
              Everything you need to connect systems, create workflows, validate outputs, and manage production-grade agentic AI safely.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sections.map(({ icon: Icon, title, body }) => (
              <div key={title} className="glass-card rounded-[28px] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-electric/12">
                  <Icon size={20} className="text-cyan-electric" />
                </div>
                <h2 className="mt-5 font-display text-[24px] font-black tracking-[-0.03em] text-white">{title}</h2>
                <p className="mt-3 text-[14px] leading-7 text-slate-mist">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
            <div className="glass-card overflow-hidden rounded-[30px]">
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-6 py-4">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-[12px] text-slate-ghost">quickstart.py</span>
              </div>
              <pre className="overflow-x-auto p-6 text-[13px] leading-7 text-slate-mist"><code>{code}</code></pre>
            </div>

            <div className="glass-card rounded-[30px] p-6">
              <p className="section-eyebrow">Need implementation help?</p>
              <h2 className="mt-4 font-display text-[28px] font-black tracking-[-0.035em] text-white">Get an architecture walkthrough.</h2>
              <p className="mt-3 text-[14px] leading-7 text-slate-mist">
                We can review your current stack, integration points, and governance model before you write the first workflow.
              </p>
              <Link href="/#demo" className="button-primary mt-6 w-full">
                Book a technical session
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SubPageShell>
  );
}
