import { useState, useEffect, useRef } from "react";

// ─── SPECTRA AI — Enterprise AI Platform ───
// Aesthetic: Deep space noir meets enterprise authority
// Combines x.ai's cosmic minimalism with c3.ai's enterprise depth

const COLORS = {
  bg: "#06060f",
  bgCard: "#0c0c1a",
  bgGlass: "rgba(12,12,26,0.7)",
  accent: "#00e5ff",
  accentAlt: "#7b2fff",
  accentWarm: "#ff6b35",
  text: "#e8e8f0",
  textMuted: "#8888a8",
  border: "rgba(255,255,255,0.06)",
};

// ─── Particle Canvas Background ───
function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationId;
    let particles = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.8 + 0.3,
        o: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,229,255,${p.o})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,229,255,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
      }}
    />
  );
}

// ─── Animated Counter ───
function AnimCounter({ target, suffix = "", prefix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = target / 60;
          const interval = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ─── Glow Button ───
function GlowButton({ children, primary = false, onClick, style = {} }) {
  const [hover, setHover] = useState(false);
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: primary ? "16px 36px" : "14px 28px",
    fontSize: primary ? "16px" : "14px",
    fontWeight: 600,
    fontFamily: "'Space Grotesk', sans-serif",
    letterSpacing: "0.02em",
    border: primary ? "none" : `1px solid rgba(0,229,255,0.3)`,
    borderRadius: "60px",
    cursor: "pointer",
    transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)",
    background: primary
      ? hover
        ? "linear-gradient(135deg, #00e5ff 0%, #7b2fff 100%)"
        : "linear-gradient(135deg, #00c8e0 0%, #6b1fee 100%)"
      : hover
      ? "rgba(0,229,255,0.1)"
      : "transparent",
    color: primary ? "#06060f" : COLORS.accent,
    boxShadow: hover
      ? primary
        ? "0 0 40px rgba(0,229,255,0.3), 0 0 80px rgba(123,47,255,0.15)"
        : "0 0 20px rgba(0,229,255,0.1)"
      : "none",
    transform: hover ? "translateY(-2px)" : "translateY(0)",
    ...style,
  };
  return (
    <button
      style={base}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// ─── Navigation ───
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Platform", "Solutions", "Industries", "Customers", "Research"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 48px",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(6,6,15,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(1.4)" : "none",
        borderBottom: scrolled ? `1px solid ${COLORS.border}` : "none",
        transition: "all 0.4s ease",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #00e5ff, #7b2fff)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            fontWeight: 800,
            color: "#06060f",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          S
        </div>
        <span
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: COLORS.text,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.02em",
          }}
        >
          SPECTRA
          <span style={{ color: COLORS.accent, marginLeft: "4px" }}>AI</span>
        </span>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "36px",
        }}
      >
        {links.map((link) => (
          <a
            key={link}
            href="#"
            style={{
              color: COLORS.textMuted,
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 500,
              fontFamily: "'Space Grotesk', sans-serif",
              transition: "color 0.2s",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => (e.target.style.color = COLORS.accent)}
            onMouseLeave={(e) => (e.target.style.color = COLORS.textMuted)}
          >
            {link}
          </a>
        ))}
        <GlowButton primary>Get Started</GlowButton>
      </div>
    </nav>
  );
}

// ─── Hero Section (x.ai cosmic style) ───
function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), 200);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "120px 24px 80px",
        overflow: "hidden",
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "800px",
          background:
            "radial-gradient(circle, rgba(0,229,255,0.08) 0%, rgba(123,47,255,0.04) 40%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 1s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 20px",
            borderRadius: "40px",
            border: "1px solid rgba(0,229,255,0.2)",
            background: "rgba(0,229,255,0.05)",
            marginBottom: "32px",
            fontSize: "13px",
            color: COLORS.accent,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 500,
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: COLORS.accent,
              animation: "pulse 2s infinite",
            }}
          />
          Now Available — Spectra Agentic Platform v3.0
        </div>

        <h1
          style={{
            fontSize: "clamp(48px, 7vw, 88px)",
            fontWeight: 800,
            lineHeight: 1.02,
            color: COLORS.text,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.04em",
            margin: "0 0 28px",
            maxWidth: "900px",
          }}
        >
          Intelligence
          <br />
          that{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00e5ff, #7b2fff, #ff6b35)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            transforms
          </span>
          <br />
          enterprise
        </h1>

        <p
          style={{
            fontSize: "20px",
            lineHeight: 1.65,
            color: COLORS.textMuted,
            maxWidth: "620px",
            margin: "0 auto 48px",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Spectra AI unifies agentic reasoning, generative models, and
          predictive ML into one platform — delivering autonomous AI solutions
          across every industry vertical.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          <GlowButton primary>
            Request Demo
            <span style={{ fontSize: "18px" }}>→</span>
          </GlowButton>
          <GlowButton>Explore Platform</GlowButton>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: 0.4,
        }}
      >
        <div
          style={{
            width: "1px",
            height: "40px",
            background: `linear-gradient(to bottom, ${COLORS.accent}, transparent)`,
          }}
        />
      </div>
    </section>
  );
}

// ─── Trusted By (c3.ai style logos bar) ───
function TrustedBy() {
  const companies = [
    "Shell",
    "Raytheon",
    "Koch Industries",
    "US Air Force",
    "Engie",
    "Baker Hughes",
    "3M",
    "Bank of America",
  ];

  return (
    <section
      style={{
        padding: "60px 48px",
        borderTop: `1px solid ${COLORS.border}`,
        borderBottom: `1px solid ${COLORS.border}`,
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      <p
        style={{
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: COLORS.textMuted,
          marginBottom: "32px",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        Trusted by industry leaders
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "56px",
          flexWrap: "wrap",
        }}
      >
        {companies.map((c) => (
          <span
            key={c}
            style={{
              fontSize: "18px",
              fontWeight: 700,
              color: "rgba(136,136,168,0.4)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              transition: "color 0.3s",
              cursor: "default",
            }}
            onMouseEnter={(e) =>
              (e.target.style.color = "rgba(136,136,168,0.8)")
            }
            onMouseLeave={(e) =>
              (e.target.style.color = "rgba(136,136,168,0.4)")
            }
          >
            {c}
          </span>
        ))}
      </div>
    </section>
  );
}

// ─── Stats Section ───
function Stats() {
  const stats = [
    { value: 2.5, suffix: "B+", label: "AI predictions daily" },
    { value: 250, suffix: "+", label: "Enterprise deployments" },
    { value: 99.7, suffix: "%", label: "Platform uptime SLA" },
    { value: 26, suffix: "x", label: "Faster development" },
  ];

  return (
    <section
      style={{
        padding: "80px 48px",
        display: "flex",
        justifyContent: "center",
        gap: "64px",
        flexWrap: "wrap",
        position: "relative",
        zIndex: 1,
      }}
    >
      {stats.map((s, i) => (
        <div key={i} style={{ textAlign: "center", minWidth: "180px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.03em",
              background:
                "linear-gradient(135deg, #00e5ff, #7b2fff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            <AnimCounter target={s.value} suffix={s.suffix} />
          </div>
          <p
            style={{
              fontSize: "14px",
              color: COLORS.textMuted,
              fontFamily: "'DM Sans', sans-serif",
              marginTop: "8px",
            }}
          >
            {s.label}
          </p>
        </div>
      ))}
    </section>
  );
}

// ─── Product Suite (c3.ai inspired) ───
function ProductSuite() {
  const [active, setActive] = useState(0);

  const products = [
    {
      icon: "⬡",
      name: "Agentic Platform",
      tag: "CORE",
      desc: "Build, deploy, and orchestrate autonomous AI agents that reason, plan, and act across enterprise workflows with full observability and governance.",
      features: [
        "Multi-agent orchestration",
        "Tool-use & function calling",
        "Memory & context management",
        "Enterprise guardrails",
      ],
    },
    {
      icon: "◈",
      name: "Generative AI",
      tag: "GENAI",
      desc: "Enterprise-grade generative AI with retrieval-augmented generation, grounded in your proprietary data with hallucination detection built in.",
      features: [
        "RAG pipeline builder",
        "Multi-model routing",
        "Citation & grounding",
        "Fine-tuning studio",
      ],
    },
    {
      icon: "◉",
      name: "Predictive Analytics",
      tag: "ML",
      desc: "Production ML pipelines for demand forecasting, anomaly detection, predictive maintenance, and optimization across billions of time-series data points.",
      features: [
        "AutoML + feature store",
        "Real-time inference",
        "Drift detection",
        "Explainability dashboard",
      ],
    },
    {
      icon: "⬢",
      name: "AI Applications",
      tag: "APPS",
      desc: "Pre-built, configurable AI applications for supply chain, energy, finance, and defense — deployable in weeks, not months.",
      features: [
        "20+ turnkey applications",
        "Industry-specific models",
        "Low-code customization",
        "API-first architecture",
      ],
    },
  ];

  return (
    <section
      style={{
        padding: "120px 48px",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div style={{ marginBottom: "64px" }}>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: COLORS.accent,
            marginBottom: "16px",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          Platform
        </p>
        <h2
          style={{
            fontSize: "48px",
            fontWeight: 800,
            color: COLORS.text,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            maxWidth: "600px",
          }}
        >
          One platform.
          <br />
          Every AI capability.
        </h2>
      </div>

      <div style={{ display: "flex", gap: "24px" }}>
        {/* Left tabs */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            minWidth: "280px",
          }}
        >
          {products.map((p, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              style={{
                padding: "20px 24px",
                borderRadius: "16px",
                cursor: "pointer",
                background:
                  active === i ? "rgba(0,229,255,0.06)" : "transparent",
                border:
                  active === i
                    ? "1px solid rgba(0,229,255,0.15)"
                    : "1px solid transparent",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <span style={{ fontSize: "24px", opacity: active === i ? 1 : 0.4 }}>
                  {p.icon}
                </span>
                <div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color:
                        active === i ? COLORS.accent : COLORS.textMuted,
                      fontFamily: "'Space Grotesk', sans-serif",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {p.tag}
                  </span>
                  <div
                    style={{
                      fontSize: "17px",
                      fontWeight: 600,
                      color:
                        active === i ? COLORS.text : COLORS.textMuted,
                      fontFamily: "'Space Grotesk', sans-serif",
                      marginTop: "2px",
                    }}
                  >
                    {p.name}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right detail card */}
        <div
          style={{
            flex: 1,
            padding: "48px",
            borderRadius: "24px",
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.border}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Top glow */}
          <div
            style={{
              position: "absolute",
              top: "-80px",
              right: "-80px",
              width: "250px",
              height: "250px",
              background:
                "radial-gradient(circle, rgba(123,47,255,0.12), transparent 70%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          <div style={{ position: "relative" }}>
            <span
              style={{
                fontSize: "48px",
                display: "block",
                marginBottom: "20px",
              }}
            >
              {products[active].icon}
            </span>
            <h3
              style={{
                fontSize: "32px",
                fontWeight: 700,
                color: COLORS.text,
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.02em",
                marginBottom: "16px",
              }}
            >
              {products[active].name}
            </h3>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.7,
                color: COLORS.textMuted,
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: "32px",
                maxWidth: "500px",
              }}
            >
              {products[active].desc}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {products[active].features.map((f, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "12px 16px",
                    borderRadius: "10px",
                    background: "rgba(0,229,255,0.04)",
                    border: "1px solid rgba(0,229,255,0.08)",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: COLORS.accent,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: "13px",
                      color: COLORS.text,
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 500,
                    }}
                  >
                    {f}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Industries Grid (c3.ai style) ───
function Industries() {
  const industries = [
    { icon: "🏭", name: "Manufacturing", desc: "Predictive maintenance, yield optimization, digital twins" },
    { icon: "⛽", name: "Energy & Utilities", desc: "Grid optimization, demand forecasting, ESG monitoring" },
    { icon: "🏦", name: "Financial Services", desc: "Fraud detection, AML, credit risk, smart lending" },
    { icon: "🛡️", name: "Defense & Intel", desc: "Decision advantage, contested logistics, SIGINT analysis" },
    { icon: "🏥", name: "Healthcare", desc: "Clinical decision support, drug discovery, patient flow" },
    { icon: "📡", name: "Telecommunications", desc: "Network optimization, churn prediction, 5G planning" },
  ];

  const [hovered, setHovered] = useState(null);

  return (
    <section
      style={{
        padding: "120px 48px",
        maxWidth: "1200px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "64px" }}>
        <p
          style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: COLORS.accent,
            marginBottom: "16px",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          Industries
        </p>
        <h2
          style={{
            fontSize: "48px",
            fontWeight: 800,
            color: COLORS.text,
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          AI for every vertical
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {industries.map((ind, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              padding: "40px 32px",
              borderRadius: "20px",
              background:
                hovered === i ? "rgba(0,229,255,0.04)" : COLORS.bgCard,
              border: `1px solid ${
                hovered === i ? "rgba(0,229,255,0.15)" : COLORS.border
              }`,
              cursor: "pointer",
              transition: "all 0.35s ease",
              transform: hovered === i ? "translateY(-4px)" : "none",
            }}
          >
            <span style={{ fontSize: "36px", display: "block", marginBottom: "20px" }}>
              {ind.icon}
            </span>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: COLORS.text,
                fontFamily: "'Space Grotesk', sans-serif",
                marginBottom: "10px",
              }}
            >
              {ind.name}
            </h3>
            <p
              style={{
                fontSize: "14px",
                color: COLORS.textMuted,
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: 1.6,
              }}
            >
              {ind.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── x.ai-style Product Showcase ───
function ProductShowcase() {
  return (
    <section
      style={{
        padding: "120px 48px",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: "80px",
        }}
      >
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: COLORS.accentWarm,
              marginBottom: "16px",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            Meet Spectra Agent
          </p>
          <h2
            style={{
              fontSize: "48px",
              fontWeight: 800,
              color: COLORS.text,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            Your enterprise
            <br />
            co-pilot
          </h2>
          <p
            style={{
              fontSize: "17px",
              lineHeight: 1.75,
              color: COLORS.textMuted,
              fontFamily: "'DM Sans', sans-serif",
              marginBottom: "36px",
              maxWidth: "480px",
            }}
          >
            Spectra Agent combines deep reasoning with real-time access to your
            enterprise data. Ask complex questions, trigger workflows, and get
            grounded answers with full citation trails — all through natural
            conversation.
          </p>
          <GlowButton primary>
            Try Spectra Agent
            <span style={{ fontSize: "18px" }}>→</span>
          </GlowButton>
        </div>

        {/* Mock chat interface */}
        <div
          style={{
            flex: 1,
            maxWidth: "480px",
            borderRadius: "24px",
            background: COLORS.bgCard,
            border: `1px solid ${COLORS.border}`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "16px 24px",
              borderBottom: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: COLORS.accent,
              }}
            />
            <span
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: COLORS.text,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              Spectra Agent
            </span>
            <span
              style={{
                fontSize: "11px",
                color: COLORS.textMuted,
                marginLeft: "auto",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Connected to 12 data sources
            </span>
          </div>

          <div style={{ padding: "24px" }}>
            {/* User message */}
            <div
              style={{
                background: "rgba(0,229,255,0.08)",
                borderRadius: "16px 16px 4px 16px",
                padding: "14px 18px",
                marginBottom: "16px",
                maxWidth: "85%",
                marginLeft: "auto",
              }}
            >
              <p
                style={{
                  fontSize: "14px",
                  color: COLORS.text,
                  fontFamily: "'DM Sans', sans-serif",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                What caused the 23% spike in equipment failures across our Gulf
                Coast facilities last quarter?
              </p>
            </div>

            {/* Agent reply */}
            <div
              style={{
                background: "rgba(123,47,255,0.06)",
                borderRadius: "16px 16px 16px 4px",
                padding: "18px",
                maxWidth: "90%",
              }}
            >
              <p
                style={{
                  fontSize: "14px",
                  color: COLORS.text,
                  fontFamily: "'DM Sans', sans-serif",
                  lineHeight: 1.65,
                  margin: "0 0 12px",
                }}
              >
                Analysis of 847 work orders and 12.4M sensor readings across 3
                facilities identifies two root causes:
              </p>
              <div
                style={{
                  padding: "12px 14px",
                  background: "rgba(0,229,255,0.04)",
                  borderRadius: "10px",
                  border: "1px solid rgba(0,229,255,0.08)",
                  marginBottom: "8px",
                }}
              >
                <p
                  style={{
                    fontSize: "13px",
                    color: COLORS.text,
                    fontFamily: "'DM Sans', sans-serif",
                    margin: 0,
                  }}
                >
                  <strong style={{ color: COLORS.accent }}>1.</strong> Bearing
                  degradation in Turbine Units 7-12 correlated with humidity
                  above 89% (p&lt;0.001)
                </p>
              </div>
              <div
                style={{
                  padding: "12px 14px",
                  background: "rgba(0,229,255,0.04)",
                  borderRadius: "10px",
                  border: "1px solid rgba(0,229,255,0.08)",
                }}
              >
                <p
                  style={{
                    fontSize: "13px",
                    color: COLORS.text,
                    fontFamily: "'DM Sans', sans-serif",
                    margin: 0,
                  }}
                >
                  <strong style={{ color: COLORS.accent }}>2.</strong>{" "}
                  Maintenance schedule deviation of 14 days avg. due to
                  contractor shortages
                </p>
              </div>
              <p
                style={{
                  fontSize: "11px",
                  color: COLORS.textMuted,
                  fontFamily: "'DM Sans', sans-serif",
                  marginTop: "12px",
                  marginBottom: 0,
                }}
              >
                📎 3 sources cited · Confidence: 94.2%
              </p>
            </div>
          </div>

          {/* Input bar */}
          <div
            style={{
              padding: "16px 24px",
              borderTop: `1px solid ${COLORS.border}`,
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                fontSize: "13px",
                color: COLORS.textMuted,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Ask Spectra anything...
            </div>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                background: "linear-gradient(135deg, #00e5ff, #7b2fff)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              ↑
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ───
function CTA() {
  return (
    <section
      style={{
        padding: "120px 48px",
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "80px 60px",
          borderRadius: "32px",
          background: COLORS.bgCard,
          border: `1px solid ${COLORS.border}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-60px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "500px",
            height: "300px",
            background:
              "radial-gradient(ellipse, rgba(0,229,255,0.1), rgba(123,47,255,0.05), transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative" }}>
          <h2
            style={{
              fontSize: "44px",
              fontWeight: 800,
              color: COLORS.text,
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              marginBottom: "20px",
            }}
          >
            Ready to transform
            <br />
            your enterprise?
          </h2>
          <p
            style={{
              fontSize: "17px",
              color: COLORS.textMuted,
              fontFamily: "'DM Sans', sans-serif",
              marginBottom: "40px",
              maxWidth: "500px",
              margin: "0 auto 40px",
              lineHeight: 1.6,
            }}
          >
            Join 250+ enterprises deploying AI at scale. Start with a pilot and
            see results in weeks, not months.
          </p>
          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
            }}
          >
            <GlowButton primary>
              Schedule a Demo
              <span style={{ fontSize: "18px" }}>→</span>
            </GlowButton>
            <GlowButton>Read Case Studies</GlowButton>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───
function Footer() {
  const columns = [
    {
      title: "Platform",
      links: ["Agentic AI", "Generative AI", "Predictive ML", "AI Applications", "Pricing"],
    },
    {
      title: "Solutions",
      links: ["Supply Chain", "Energy Management", "Fraud Detection", "Predictive Maintenance", "CRM"],
    },
    {
      title: "Industries",
      links: ["Manufacturing", "Financial Services", "Defense", "Healthcare", "Energy"],
    },
    {
      title: "Company",
      links: ["About", "Careers", "Research", "Blog", "Contact"],
    },
  ];

  return (
    <footer
      style={{
        padding: "80px 48px 40px",
        borderTop: `1px solid ${COLORS.border}`,
        position: "relative",
        zIndex: 1,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          gap: "80px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ minWidth: "240px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #00e5ff, #7b2fff)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 800,
                color: "#06060f",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              S
            </div>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                color: COLORS.text,
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              SPECTRA{" "}
              <span style={{ color: COLORS.accent }}>AI</span>
            </span>
          </div>
          <p
            style={{
              fontSize: "14px",
              color: COLORS.textMuted,
              fontFamily: "'DM Sans', sans-serif",
              lineHeight: 1.6,
              maxWidth: "260px",
            }}
          >
            Enterprise AI that sees the full spectrum.
            <br />
            From prediction to action.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p
              style={{
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: COLORS.text,
                marginBottom: "16px",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {col.title}
            </p>
            {col.links.map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: "block",
                  fontSize: "14px",
                  color: COLORS.textMuted,
                  textDecoration: "none",
                  fontFamily: "'DM Sans', sans-serif",
                  marginBottom: "10px",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = COLORS.accent)}
                onMouseLeave={(e) => (e.target.style.color = COLORS.textMuted)}
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "48px auto 0",
          paddingTop: "24px",
          borderTop: `1px solid ${COLORS.border}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontSize: "13px",
            color: COLORS.textMuted,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          © 2026 Spectra AI, Inc. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          {["Privacy", "Terms", "Security"].map((l) => (
            <a
              key={l}
              href="#"
              style={{
                fontSize: "13px",
                color: COLORS.textMuted,
                textDecoration: "none",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

// ─── Global styles injection ───
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
      
      * { margin: 0; padding: 0; box-sizing: border-box; }
      
      body, html {
        background: ${COLORS.bg};
        color: ${COLORS.text};
        font-family: 'DM Sans', sans-serif;
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }
      
      ::selection {
        background: rgba(0,229,255,0.25);
        color: #fff;
      }
      
      @keyframes pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(1.5); }
      }
      
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
      ::-webkit-scrollbar-thumb { background: rgba(0,229,255,0.2); border-radius: 3px; }
    `}</style>
  );
}

// ─── Main App ───
export default function SpectraAI() {
  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", position: "relative" }}>
      <GlobalStyles />
      <ParticleField />
      <Nav />
      <Hero />
      <TrustedBy />
      <Stats />
      <ProductSuite />
      <ProductShowcase />
      <Industries />
      <CTA />
      <Footer />
    </div>
  );
}
