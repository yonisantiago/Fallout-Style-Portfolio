import { useRef, useEffect, useState } from "react";
import { HeroCanvas } from "@/components/HeroCanvas";

// ─── UI Components ─────────────────────────────────────────────────────────────

function GlitchText({ text }: { text: string }) {
  const [glitching, setGlitching] = useState(false);
  useEffect(() => {
    const interval = setInterval(
      () => {
        setGlitching(true);
        setTimeout(() => setGlitching(false), 150);
      },
      4000 + Math.random() * 3000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      style={{
        display: "inline-block",
        filter: glitching
          ? "drop-shadow(2px 0 #ff0000) drop-shadow(-2px 0 #00ffff)"
          : "none",
        transform: glitching ? `translateX(${(Math.random() - 0.5) * 4}px)` : "none",
        transition: "none",
      }}
    >
      {text}
    </span>
  );
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 45);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && started && (
        <span
          style={{
            display: "inline-block",
            width: "8px",
            height: "1em",
            background: "var(--t-cursor)",
            marginLeft: "2px",
            verticalAlign: "text-bottom",
            animation: "blink 0.7s step-end infinite",
          }}
        />
      )}
    </span>
  );
}

function PipBoyPanel({
  children,
  title,
  className = "",
}: {
  children: React.ReactNode;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={`relative ${className}`}
      style={{
        border: "1px solid var(--t-border-50)",
        boxShadow: "0 0 20px var(--t-border-10), var(--t-panel-inset)",
        background: "var(--t-panel-bg)",
        borderRadius: "4px",
      }}
    >
      <div
        className="absolute -top-3 left-4 px-2 text-xs tracking-widest"
        style={{
          color: "var(--t-primary)",
          fontFamily: "monospace",
          background: "var(--t-panel-bg)",
          textShadow: "var(--t-glow-sm)",
        }}
      >
        [ {title} ]
      </div>
      {children}
    </div>
  );
}

function SkillBar({
  skill,
  level,
  delay,
}: {
  skill: string;
  level: number;
  delay: number;
}) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(level), delay + 500);
    return () => clearTimeout(t);
  }, [level, delay]);

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span style={{ color: "var(--t-primary)", fontFamily: "monospace", fontSize: "12px" }}>
          {skill}
        </span>
        <span
          style={{ color: "var(--t-primary)", fontFamily: "monospace", fontSize: "11px", opacity: 0.7 }}
        >
          {level}/100
        </span>
      </div>
      <div
        className="w-full h-2 relative overflow-hidden"
        style={{
          background: "var(--t-fill-8)",
          border: "1px solid var(--t-border-30)",
        }}
      >
        <div
          className="h-full transition-all duration-1000"
          style={{
            width: `${width}%`,
            background: "var(--t-skillbar)",
            boxShadow: "var(--t-skillbar-glow)",
            transitionDelay: `${delay}ms`,
          }}
        />
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute top-0 bottom-0"
            style={{
              left: `${(i + 1) * 5}%`,
              width: "1px",
              background: "var(--t-panel-bg)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Data ──────────────────────────────────────────────────────────────────────

const skills = [
  { skill: "JAVASCRIPT/TYPESCRIPT", level: 92 },
  { skill: "REACT / NEXT.JS", level: 88 },
  { skill: "NODE.JS / EXPRESS", level: 85 },
  { skill: "THREE.JS / WebGL", level: 78 },
  { skill: "PYTHON / DJANGO", level: 80 },
  { skill: "POSTGRESQL / SQL", level: 82 },
  { skill: "DOCKER / KUBERNETES", level: 74 },
  { skill: "RUST", level: 65 },
];

const projects = [
  {
    id: "PROJ-001",
    name: "VAULT-COMM",
    desc: "Encrypted P2P communication system built for post-apocalyptic networks. Real-time sync, zero knowledge proofs.",
    tech: ["RUST", "WebRTC", "WASM"],
    status: "OPERATIONAL",
    year: "2025",
    link: "#",
  },
  {
    id: "PROJ-002",
    name: "PIP-BOY ANALYTICS",
    desc: "Full-stack data visualization platform with AI-powered insights. Processes 10M events/day.",
    tech: ["React", "D3.js", "Python"],
    status: "OPERATIONAL",
    year: "2025",
    link: "#",
  },
  {
    id: "PROJ-003",
    name: "STIMPAK API",
    desc: "High-throughput REST & GraphQL API serving 50k concurrent connections. 99.9% uptime.",
    tech: ["Node.js", "GraphQL", "Redis"],
    status: "ACTIVE",
    year: "2024",
    link: "#",
  },
  {
    id: "PROJ-004",
    name: "NUKA-WORLD CMS",
    desc: "Headless CMS with AI content generation, multi-tenant architecture, and real-time collaboration.",
    tech: ["Next.js", "PostgreSQL", "AI"],
    status: "ACTIVE",
    year: "2024",
    link: "#",
  },
];

const posts = [
  {
    date: "2026.03.15",
    title: "Building Real-Time Systems at Scale",
    excerpt:
      "How I designed a message queue that survived 200k concurrent users — and the lessons from what broke first.",
    tags: ["ARCHITECTURE", "PERFORMANCE"],
    link: "#",
  },
  {
    date: "2026.02.28",
    title: "Three.js & WebGL: From Zero to Vault",
    excerpt:
      "A deep dive into 3D web graphics, shader programming, and creating interactive experiences that run at 60fps.",
    tags: ["THREE.JS", "WEBGL"],
    link: "#",
  },
  {
    date: "2026.01.10",
    title: "The Art of the API Contract",
    excerpt:
      "OpenAPI-first development changed how I ship software. Here's why contract-first is the only way to build.",
    tags: ["API DESIGN", "DX"],
    link: "#",
  },
];

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [navBlink, setNavBlink] = useState(true);
  const [contactForm, setContactForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handler = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setNavBlink((b) => !b), 500);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={isDark ? "pip-dark" : "pip-light"}
      style={{
        background: "var(--t-bg)",
        minHeight: "100vh",
        color: "var(--t-primary)",
        fontFamily: "'Courier New', Courier, monospace",
        position: "relative",
        overflow: "hidden",
        transition: "background 0.35s ease, color 0.35s ease",
      }}
    >
      {/* CRT Scanlines */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          zIndex: 50,
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, var(--t-scanlines) 2px, var(--t-scanlines) 4px)`,
        }}
      />
      {/* CRT Vignette */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          zIndex: 40,
          background: `radial-gradient(ellipse at center, transparent 55%, var(--t-vignette) 100%)`,
        }}
      />

      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-8 py-3"
        style={{
          background: "var(--t-nav-bg)",
          borderBottom: "1px solid var(--t-border-25)",
          backdropFilter: "blur(6px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-bold"
            style={{
              borderColor: "var(--t-primary)",
              color: "var(--t-primary)",
              boxShadow: "var(--t-glow-sm)",
            }}
          >
            13
          </div>
          <span style={{ fontSize: "13px", letterSpacing: "4px", textShadow: "var(--t-glow-sm)" }}>
            VAULT-TEC PORTFOLIO
          </span>
          <span style={{ opacity: navBlink ? 1 : 0, transition: "none" }}>_</span>
        </div>
        <div className="flex items-center gap-6">
          {["ABOUT", "SKILLS", "WORK", "BLOG", "CONTACT"].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              style={{
                background: "none",
                border: "none",
                color: "var(--t-primary)",
                fontFamily: "inherit",
                fontSize: "11px",
                letterSpacing: "4px",
                cursor: "pointer",
                textShadow: "var(--t-glow-sm)",
                padding: 0,
                transition: "all 0.15s",
              }}
            >
              {item}
            </button>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDark((d) => !d)}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            style={{
              background: "var(--t-fill-7)",
              border: "1px solid var(--t-border-50)",
              color: "var(--t-primary)",
              fontFamily: "inherit",
              fontSize: "10px",
              letterSpacing: "2px",
              cursor: "pointer",
              padding: "4px 10px",
              borderRadius: "2px",
              transition: "all 0.2s",
              boxShadow: "var(--t-glow-sm)",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--t-fill-15)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--t-fill-7)";
            }}
          >
            {isDark ? "◑ LIGHT" : "● DARK"}
          </button>
        </div>
      </nav>

      {/* SCROLL CONTAINER */}
      <div
        ref={scrollRef}
        style={{ height: "100vh", overflowY: "auto", position: "relative" }}
      >
        {/* ── HERO ── */}
        <section
          style={{
            height: "100vh",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ position: "absolute", inset: 0 }}>
            <HeroCanvas scrollY={scrollY} />
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 10,
              textAlign: "center",
              padding: "2rem 2.5rem",
              background: "var(--t-hero-backdrop)",
              borderRadius: "6px",
              backdropFilter: isDark ? "none" : "blur(2px)",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "8px",
                opacity: 0.65,
                marginBottom: "1.5rem",
                color: "var(--t-hero-text)",
                textShadow: "var(--t-hero-text-shadow)",
              }}
            >
              ◄ VAULT-TEC INDUSTRIES — TERMINAL SYSTEM 3.7.1 ►
            </div>

            <h1
              style={{
                fontSize: "clamp(3.5rem, 10vw, 8rem)",
                fontWeight: 900,
                lineHeight: 0.95,
                margin: 0,
                color: "var(--t-hero-text)",
                textShadow: "var(--t-hero-text-shadow)",
                letterSpacing: "0.08em",
                WebkitTextStroke: "var(--t-hero-stroke)",
              }}
            >
              <GlitchText text="JOHN" />
              <br />
              <span style={{ fontSize: "0.6em", opacity: 0.9 }}>
                <GlitchText text="WANDERER" />
              </span>
            </h1>

            <div
              style={{
                fontSize: "13px",
                letterSpacing: "5px",
                marginTop: "1.5rem",
                opacity: isDark ? 0.75 : 1,
                color: "var(--t-hero-text)",
                fontWeight: 700,
                textShadow: "var(--t-hero-text-shadow)",
              }}
            >
              <TypewriterText
                text="// SOFTWARE ENGINEER & DIGITAL WASTELAND ARCHITECT"
                delay={600}
              />
            </div>

            <div
              style={{
                marginTop: "2.5rem",
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {[
                { label: "► VIEW MY WORK", action: () => scrollTo("work"), solid: true },
                { label: "◄ CONTACT ME", action: () => scrollTo("contact"), solid: false },
              ].map(({ label, action, solid }) => (
                <button
                  key={label}
                  onClick={action}
                  style={{
                    padding: "12px 32px",
                    background: solid ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0.2)",
                    border: solid
                      ? "1px solid var(--t-hero-text)"
                      : "1px solid rgba(184,255,176,0.5)",
                    color: "var(--t-hero-text)",
                    fontFamily: "inherit",
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "4px",
                    cursor: "pointer",
                    textShadow: "var(--t-hero-text-shadow)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(0,0,0,0.55)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = solid
                      ? "rgba(0,0,0,0.35)"
                      : "rgba(0,0,0,0.2)";
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div
              style={{
                position: "absolute",
                bottom: "-6rem",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: "11px",
                opacity: 0.45,
                animation: "bounceY 2s ease-in-out infinite",
                whiteSpace: "nowrap",
              }}
            >
              ▼ SCROLL TO EXPLORE WASTELAND
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" style={{ padding: "8rem 4rem 6rem", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", opacity: 0.45, marginBottom: "0.4rem" }}>
            ◄ SECTION 01 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "var(--t-glow-md)",
              margin: "0 0 3rem",
            }}
          >
            ABOUT.EXE
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2rem",
            }}
          >
            <PipBoyPanel title="DWELLER PROFILE" className="p-6">
              <div
                style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", paddingTop: "0.75rem" }}
              >
                <div
                  style={{
                    width: "96px",
                    height: "96px",
                    border: "2px solid var(--t-primary)",
                    borderRadius: "50%",
                    flexShrink: 0,
                    boxShadow: "var(--t-glow-xl)",
                    background: "var(--t-fill-8)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "40px",
                  }}
                >
                  👤
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {[
                    ["DESIGNATION", "John Wanderer"],
                    ["SPECIALIZATION", "Full-Stack Engineer"],
                    ["VAULT", "San Francisco, CA"],
                    ["EXPERIENCE", "7 YEARS IN THE WASTELAND"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div style={{ fontSize: "10px", opacity: 0.55, letterSpacing: "2px" }}>
                        {label}:
                      </div>
                      <div
                        style={{
                          fontSize: label === "DESIGNATION" ? "16px" : "12px",
                          fontWeight: label === "DESIGNATION" ? "bold" : "normal",
                          textShadow: label === "DESIGNATION" ? "var(--t-glow-sm)" : "none",
                        }}
                      >
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </PipBoyPanel>

            <PipBoyPanel title="TRANSMISSION" className="p-6">
              <div style={{ paddingTop: "0.75rem" }}>
                <p style={{ fontSize: "12px", lineHeight: 1.85, opacity: 0.9 }}>
                  <TypewriterText
                    text="> HELLO WORLD. I am a software engineer who builds scalable, performant web applications that survive the post-apocalyptic demands of modern users."
                    delay={300}
                  />
                </p>
                <p style={{ fontSize: "12px", lineHeight: 1.85, opacity: 0.75, marginTop: "1rem" }}>
                  I specialize in full-stack development, interactive 3D experiences, and distributed systems. When not coding, I'm exploring the wastelands of emerging technology.
                </p>
                <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {["Open Source", "3D Web", "Systems Design", "Performance"].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "3px 10px",
                        border: "1px solid var(--t-border-35)",
                        fontSize: "10px",
                        letterSpacing: "2px",
                        color: "var(--t-dim-75)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </PipBoyPanel>

            <PipBoyPanel title="S.P.E.C.I.A.L STATS" className="p-6 col-span-2">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gap: "1rem",
                  paddingTop: "1rem",
                  textAlign: "center",
                }}
              >
                {[
                  { stat: "S", name: "STRENGTH", val: 8, desc: "Problem Solving" },
                  { stat: "P", name: "PERCEPTION", val: 9, desc: "Code Review" },
                  { stat: "E", name: "ENDURANCE", val: 7, desc: "Long Projects" },
                  { stat: "C", name: "CHARISMA", val: 8, desc: "Team Player" },
                  { stat: "I", name: "INTELLIGENCE", val: 10, desc: "Architecture" },
                  { stat: "A", name: "AGILITY", val: 9, desc: "Fast Delivery" },
                  { stat: "L", name: "LUCK", val: 7, desc: "Bug-Free Code" },
                ].map(({ stat, val, desc }) => (
                  <div
                    key={stat}
                    style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}
                  >
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "50%",
                        border: "2px solid var(--t-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "22px",
                        fontWeight: "bold",
                        boxShadow: "var(--t-glow-xl)",
                        background: "var(--t-fill-5)",
                      }}
                    >
                      {val}
                    </div>
                    <div style={{ fontSize: "11px", letterSpacing: "1px" }}>{stat}</div>
                    <div style={{ fontSize: "8px", opacity: 0.5, letterSpacing: "1px" }}>{desc}</div>
                  </div>
                ))}
              </div>
            </PipBoyPanel>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", opacity: 0.45, marginBottom: "0.4rem" }}>
            ◄ SECTION 02 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "var(--t-glow-md)",
              margin: "0 0 3rem",
            }}
          >
            SKILLS.DAT
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
            <PipBoyPanel title="PROFICIENCIES" className="p-6">
              <div style={{ paddingTop: "1rem" }}>
                {skills.slice(0, 4).map((s, i) => (
                  <SkillBar key={s.skill} {...s} delay={i * 200} />
                ))}
              </div>
            </PipBoyPanel>

            <PipBoyPanel title="CAPABILITIES" className="p-6">
              <div style={{ paddingTop: "1rem" }}>
                {skills.slice(4).map((s, i) => (
                  <SkillBar key={s.skill} {...s} delay={i * 200 + 400} />
                ))}
              </div>
            </PipBoyPanel>

            <PipBoyPanel title="TECH ARSENAL" className="p-6 col-span-2">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", paddingTop: "1rem" }}>
                {[
                  "React", "Next.js", "TypeScript", "Node.js", "Python", "Rust",
                  "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS",
                  "Three.js", "WebGL", "WebRTC", "GraphQL", "REST API", "gRPC",
                  "Git", "CI/CD", "Linux", "Vim",
                ].map((tech) => (
                  <div
                    key={tech}
                    style={{
                      padding: "5px 14px",
                      border: "1px solid var(--t-border-35)",
                      fontSize: "11px",
                      letterSpacing: "2px",
                      background: "var(--t-fill-4)",
                      cursor: "default",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "var(--t-fill-15)";
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--t-border-70)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "var(--t-fill-4)";
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--t-border-35)";
                    }}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </PipBoyPanel>
          </div>
        </section>

        {/* ── WORK ── */}
        <section id="work" style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", opacity: 0.45, marginBottom: "0.4rem" }}>
            ◄ SECTION 03 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "var(--t-glow-md)",
              margin: "0 0 3rem",
            }}
          >
            MY.WORK
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {projects.map((p) => (
              <a
                key={p.id}
                href={p.link}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    border: "1px solid var(--t-border-30)",
                    padding: "1.5rem",
                    background: "var(--t-panel-bg2)",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    position: "relative",
                    overflow: "hidden",
                    height: "100%",
                    borderRadius: "3px",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "var(--t-border-70)";
                    el.style.background = "var(--t-panel-hover)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.borderColor = "var(--t-border-30)";
                    el.style.background = "var(--t-panel-bg2)";
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "0.6rem",
                    }}
                  >
                    <span style={{ fontSize: "10px", opacity: 0.45, letterSpacing: "3px" }}>
                      {p.id}
                    </span>
                    <span
                      style={{
                        fontSize: "9px",
                        letterSpacing: "2px",
                        padding: "2px 8px",
                        border: "1px solid var(--t-border-50)",
                        color: "var(--t-primary)",
                      }}
                    >
                      ● {p.status}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: "bold",
                      marginBottom: "0.75rem",
                      letterSpacing: "3px",
                      textShadow: "var(--t-glow-xl)",
                      color: "var(--t-primary)",
                    }}
                  >
                    {p.name}
                  </h3>

                  <p
                    style={{
                      fontSize: "12px",
                      lineHeight: 1.7,
                      opacity: 0.7,
                      marginBottom: "1rem",
                      color: "var(--t-primary)",
                    }}
                  >
                    {p.desc}
                  </p>

                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: "10px",
                          padding: "2px 8px",
                          background: "var(--t-fill-8)",
                          border: "1px solid var(--t-border-20)",
                          letterSpacing: "1px",
                          color: "var(--t-primary)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      bottom: "1rem",
                      right: "1rem",
                      fontSize: "10px",
                      opacity: 0.35,
                      letterSpacing: "2px",
                      color: "var(--t-primary)",
                    }}
                  >
                    {p.year}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ── BLOG ── */}
        <section id="blog" style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", opacity: 0.45, marginBottom: "0.4rem" }}>
            ◄ SECTION 04 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "var(--t-glow-md)",
              margin: "0 0 3rem",
            }}
          >
            BLOG.LOG
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {posts.map((post, i) => (
              <PipBoyPanel key={i} title={`ENTRY-${String(i + 1).padStart(3, "0")}`} className="p-6">
                <a href={post.link} style={{ textDecoration: "none" }}>
                  <div
                    style={{
                      paddingTop: "0.75rem",
                      display: "flex",
                      gap: "2rem",
                      cursor: "pointer",
                    }}
                  >
                    <div
                      style={{
                        width: "80px",
                        flexShrink: 0,
                        fontSize: "10px",
                        opacity: 0.5,
                        letterSpacing: "1px",
                        lineHeight: 1.6,
                        color: "var(--t-primary)",
                      }}
                    >
                      {post.date}
                    </div>

                    <div style={{ flex: 1 }}>
                      <h3
                        style={{
                          fontSize: "15px",
                          fontWeight: "bold",
                          letterSpacing: "2px",
                          marginBottom: "0.4rem",
                          color: "var(--t-primary)",
                          textShadow: "var(--t-glow-xl)",
                          transition: "text-shadow 0.2s",
                        }}
                      >
                        {post.title}
                      </h3>
                      <p
                        style={{
                          fontSize: "12px",
                          lineHeight: 1.75,
                          opacity: 0.7,
                          marginBottom: "0.75rem",
                          color: "var(--t-primary)",
                        }}
                      >
                        {post.excerpt}
                      </p>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontSize: "9px",
                              padding: "2px 8px",
                              border: "1px solid var(--t-border-30)",
                              letterSpacing: "2px",
                              opacity: 0.65,
                              color: "var(--t-primary)",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      style={{
                        flexShrink: 0,
                        alignSelf: "center",
                        fontSize: "20px",
                        opacity: 0.4,
                        color: "var(--t-primary)",
                      }}
                    >
                      ►
                    </div>
                  </div>
                </a>
              </PipBoyPanel>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" style={{ padding: "6rem 4rem", maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ fontSize: "10px", letterSpacing: "6px", opacity: 0.45, marginBottom: "0.4rem" }}>
            ◄ SECTION 05 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "var(--t-glow-md)",
              margin: "0 0 3rem",
            }}
          >
            CONTACT.TX
          </h2>

          <PipBoyPanel title="OPEN CHANNEL" className="p-8">
            {sent ? (
              <div
                style={{
                  padding: "3rem 1rem",
                  textAlign: "center",
                  paddingTop: "2rem",
                }}
              >
                <div style={{ fontSize: "48px", marginBottom: "1rem" }}>📡</div>
                <div
                  style={{
                    fontSize: "14px",
                    letterSpacing: "5px",
                    textShadow: "var(--t-glow-md)",
                    marginBottom: "0.5rem",
                  }}
                >
                  TRANSMISSION RECEIVED
                </div>
                <div style={{ fontSize: "11px", opacity: 0.55 }}>
                  Response incoming within 24 hours, Wasteland time.
                </div>
                <button
                  onClick={() => setSent(false)}
                  style={{
                    marginTop: "1.5rem",
                    padding: "8px 24px",
                    background: "transparent",
                    border: "1px solid var(--t-border-35)",
                    color: "var(--t-dim-65)",
                    fontFamily: "inherit",
                    fontSize: "11px",
                    letterSpacing: "3px",
                    cursor: "pointer",
                  }}
                >
                  SEND ANOTHER
                </button>
              </div>
            ) : (
              <div style={{ paddingTop: "0.75rem" }}>
                {[
                  { field: "name", label: "IDENTIFICATION", placeholder: "Enter your designation..." },
                  { field: "email", label: "COMM FREQUENCY", placeholder: "your@email.com" },
                ].map(({ field, label, placeholder }) => (
                  <div key={field} style={{ marginBottom: "1.25rem" }}>
                    <label
                      style={{
                        display: "block",
                        fontSize: "10px",
                        letterSpacing: "3px",
                        opacity: 0.6,
                        marginBottom: "8px",
                      }}
                    >
                      {label}:
                    </label>
                    <input
                      type="text"
                      value={contactForm[field as keyof typeof contactForm]}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, [field]: e.target.value }))
                      }
                      placeholder={placeholder}
                      style={{
                        width: "100%",
                        background: "var(--t-fill-4)",
                        border: "1px solid var(--t-border-35)",
                        color: "var(--t-primary)",
                        fontFamily: "inherit",
                        fontSize: "13px",
                        padding: "10px 14px",
                        outline: "none",
                        boxSizing: "border-box",
                        transition: "border-color 0.2s",
                      }}
                      onFocus={(e) =>
                        ((e.target as HTMLInputElement).style.borderColor = "var(--t-border-70)")
                      }
                      onBlur={(e) =>
                        ((e.target as HTMLInputElement).style.borderColor = "var(--t-border-35)")
                      }
                    />
                  </div>
                ))}

                <div style={{ marginBottom: "1.5rem" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "10px",
                      letterSpacing: "3px",
                      opacity: 0.6,
                      marginBottom: "8px",
                    }}
                  >
                    TRANSMISSION:
                  </label>
                  <textarea
                    value={contactForm.msg}
                    onChange={(e) => setContactForm((f) => ({ ...f, msg: e.target.value }))}
                    placeholder="Compose your message..."
                    rows={5}
                    style={{
                      width: "100%",
                      background: "var(--t-fill-4)",
                      border: "1px solid var(--t-border-35)",
                      color: "var(--t-primary)",
                      fontFamily: "inherit",
                      fontSize: "13px",
                      padding: "10px 14px",
                      outline: "none",
                      resize: "vertical",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) =>
                      ((e.target as HTMLTextAreaElement).style.borderColor = "var(--t-border-70)")
                    }
                    onBlur={(e) =>
                      ((e.target as HTMLTextAreaElement).style.borderColor = "var(--t-border-35)")
                    }
                  />
                </div>

                <button
                  onClick={() => setSent(true)}
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: "var(--t-fill-6)",
                    border: "1px solid var(--t-primary)",
                    color: "var(--t-primary)",
                    fontFamily: "inherit",
                    fontSize: "11px",
                    letterSpacing: "6px",
                    cursor: "pointer",
                    boxShadow: "var(--t-glow-xl)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--t-fill-14)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--t-fill-6)";
                  }}
                >
                  ► SEND TRANSMISSION
                </button>

                <div
                  style={{
                    marginTop: "2rem",
                    paddingTop: "1.5rem",
                    borderTop: "1px solid var(--t-border-15)",
                    display: "flex",
                    justifyContent: "space-around",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  {[
                    { label: "EMAIL", value: "john@vault13.dev" },
                    { label: "GITHUB", value: "github.com/jwanderer" },
                    { label: "LINKEDIN", value: "in/johnwanderer" },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ textAlign: "center" }}>
                      <div
                        style={{
                          fontSize: "9px",
                          letterSpacing: "3px",
                          opacity: 0.45,
                          marginBottom: "4px",
                        }}
                      >
                        {label}
                      </div>
                      <div style={{ fontSize: "11px", opacity: 0.75 }}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </PipBoyPanel>
        </section>

        {/* ── FOOTER ── */}
        <footer
          style={{
            padding: "2rem 4rem",
            borderTop: "1px solid var(--t-border-15)",
            textAlign: "center",
            fontSize: "10px",
            opacity: 0.4,
            letterSpacing: "4px",
          }}
        >
          <div>VAULT-TEC INDUSTRIES © 2077 — ALL RIGHTS RESERVED</div>
          <div style={{ marginTop: "4px" }}>WAR. WAR NEVER CHANGES.</div>
        </footer>
      </div>

      <style>{`
        @keyframes bounceY {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(10px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        *, *::before, *::after { box-sizing: border-box; }
        .pip-dark ::-webkit-scrollbar { width: 5px; }
        .pip-dark ::-webkit-scrollbar-track { background: #000a00; }
        .pip-dark ::-webkit-scrollbar-thumb { background: rgba(57,255,20,0.35); border-radius: 3px; }
        .pip-light ::-webkit-scrollbar { width: 5px; }
        .pip-light ::-webkit-scrollbar-track { background: #e8f5e0; }
        .pip-light ::-webkit-scrollbar-thumb { background: rgba(26,92,0,0.35); border-radius: 3px; }
        .pip-dark input::placeholder, .pip-dark textarea::placeholder { color: rgba(57,255,20,0.25); }
        .pip-light input::placeholder, .pip-light textarea::placeholder { color: rgba(26,92,0,0.3); }
        body { margin: 0; overflow: hidden; }
      `}</style>
    </div>
  );
}
