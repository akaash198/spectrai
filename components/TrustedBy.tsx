const companies = [
  "Shell",
  "Raytheon",
  "Koch",
  "Air Force",
  "Engie",
  "Baker Hughes",
  "3M",
  "Enel",
  "BofA",
  "Petronas",
];

const proofCards = [
  { title: "Security", body: "SSO, audit trails, policy controls, private deployment options." },
  { title: "Reliability", body: "99.97% production uptime with governed rollback and observability." },
  { title: "Integration", body: "SAP, Snowflake, Databricks, AWS, Azure, ServiceNow, and more." },
];

export default function TrustedBy() {
  return (
    <section className="section-padding relative z-10 py-16 md:py-20">
      <div className="section-shell">
        <div className="glass-card rounded-[30px] px-6 py-6 md:px-8 md:py-8">
          <p className="text-center text-[11px] font-display font-bold uppercase tracking-[0.24em] text-slate-ghost">
            Trusted by enterprise operators, data teams, and mission owners
          </p>

          <div className="relative mt-7 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#07101f] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#07101f] to-transparent" />
            <div className="marquee-track flex gap-16 whitespace-nowrap">
              {[...companies, ...companies].map((company, index) => (
                <span
                  key={`${company}-${index}`}
                  className="text-[15px] font-display font-bold uppercase tracking-[0.16em] text-white/[0.22]"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {proofCards.map((card) => (
              <div key={card.title} className="rounded-[22px] border border-white/[0.06] bg-white/[0.02] px-5 py-5">
                <div className="font-display text-[13px] font-bold uppercase tracking-[0.16em] text-cyan-electric">
                  {card.title}
                </div>
                <p className="mt-3 text-[14px] leading-7 text-slate-mist">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
