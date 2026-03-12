"use client";

const companies = [
  "SHELL",
  "RAYTHEON",
  "KOCH",
  "US AIR FORCE",
  "ENGIE",
  "BAKER HUGHES",
  "3M",
  "BOFA",
  "PETRONAS",
  "ENEL",
];

export default function TrustedBy() {
  return (
    <section className="relative z-10 border-y border-white/[0.04] py-14 section-padding overflow-hidden">
      <p className="text-center text-[11px] font-display font-semibold tracking-[0.2em] uppercase text-slate-ghost mb-8">
        Trusted by industry leaders
      </p>

      {/* Scrolling marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-obsidian-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-obsidian-950 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-16 animate-marquee">
          {[...companies, ...companies].map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="text-[15px] md:text-[17px] font-display font-bold tracking-[0.08em] text-white/[0.15] hover:text-white/[0.4] transition-colors duration-500 whitespace-nowrap cursor-default select-none"
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
