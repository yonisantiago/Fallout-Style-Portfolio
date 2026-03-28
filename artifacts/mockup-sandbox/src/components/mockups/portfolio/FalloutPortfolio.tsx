import { useRef, useEffect, useState, useMemo, Suspense } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";

function useScrollY() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const el = document.getElementById("portfolio-scroll");
    if (!el) return;
    const handler = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);
  return scrollY;
}

function StarField({ scrollY }: { scrollY: number }) {
  const ref = useRef<THREE.Points>(null);
  const sphere = useMemo(() => {
    const positions = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      const r = Math.random() * 20 + 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.05;
      ref.current.rotation.x += delta * 0.02;
      ref.current.position.y = -(scrollY * 0.002);
    }
  });

  return (
    <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#39ff14"
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        opacity={0.8}
      />
    </Points>
  );
}

function VaultDoor({ scrollY }: { scrollY: number }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const spokeRefs = useRef<THREE.Mesh[]>([]);

  useFrame((_, delta) => {
    const openAngle = Math.min(scrollY / 400, 1) * Math.PI * 0.6;
    if (outerRef.current) {
      outerRef.current.rotation.z = openAngle;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -openAngle * 0.7;
    }
    spokeRefs.current.forEach((spoke, i) => {
      if (spoke) spoke.rotation.z = delta * 0.3 * (i % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group position={[0, 0.5, 0]}>
      <mesh ref={outerRef}>
        <torusGeometry args={[1.6, 0.15, 8, 64]} />
        <meshStandardMaterial color="#8b7355" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh ref={innerRef}>
        <torusGeometry args={[1.1, 0.1, 8, 64]} />
        <meshStandardMaterial color="#a0855a" metalness={0.9} roughness={0.3} />
      </mesh>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <mesh
          key={i}
          ref={(el) => { if (el) spokeRefs.current[i] = el; }}
          rotation={[0, 0, (i * Math.PI) / 4]}
        >
          <boxGeometry args={[3.2, 0.08, 0.08]} />
          <meshStandardMaterial color="#6b5a3a" metalness={0.8} roughness={0.4} />
        </mesh>
      ))}
      <mesh>
        <circleGeometry args={[0.9, 64]} />
        <meshStandardMaterial color="#0a1a0a" metalness={0.3} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <circleGeometry args={[0.6, 6]} />
        <meshStandardMaterial color="#1a2e1a" metalness={0.4} roughness={0.6} emissive="#004400" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function FloatingAtoms({ scrollY }: { scrollY: number }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3 + scrollY * 0.001;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[3.5, 0, -2]}>
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={0.5} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, (i * Math.PI * 2) / 3, Math.PI / 4 * i]}>
          <torusGeometry args={[0.7, 0.02, 8, 64]} />
          <meshStandardMaterial color="#39ff14" emissive="#39ff14" emissiveIntensity={0.3} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({ scrollY }: { scrollY: number }) {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[0, 3, 3]} color="#39ff14" intensity={2} />
      <pointLight position={[-3, -2, 2]} color="#00aa44" intensity={1} />
      <StarField scrollY={scrollY} />
      <VaultDoor scrollY={scrollY} />
      <FloatingAtoms scrollY={scrollY} />
    </>
  );
}

function GlitchText({ text, className }: { text: string; className?: string }) {
  const [glitching, setGlitching] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 150);
    }, 4000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      className={className}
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
    const start = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(start);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && started && (
        <span className="inline-block w-2 h-4 bg-green-400 ml-1 animate-pulse" />
      )}
    </span>
  );
}

function ScanlineOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)",
      }}
    />
  );
}

function CRTVignette() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40"
      style={{
        background:
          "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.7) 100%)",
      }}
    />
  );
}

function NavBar() {
  const [blink, setBlink] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-30 px-8 py-3 flex items-center justify-between"
      style={{
        background: "rgba(0,10,0,0.85)",
        borderBottom: "1px solid rgba(57,255,20,0.3)",
        backdropFilter: "blur(4px)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold"
          style={{
            borderColor: "#39ff14",
            color: "#39ff14",
            boxShadow: "0 0 10px #39ff14",
          }}
        >
          13
        </div>
        <span style={{ color: "#39ff14", fontFamily: "monospace", fontSize: "14px", letterSpacing: "4px" }}>
          VAULT-TEC PORTFOLIO
        </span>
        <span
          style={{
            color: "#39ff14",
            opacity: blink ? 1 : 0,
            fontFamily: "monospace",
            fontSize: "14px",
          }}
        >
          _
        </span>
      </div>
      <div className="flex gap-6">
        {["ABOUT", "SKILLS", "WORK", "BLOG", "CONTACT"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-xs tracking-widest transition-all duration-200 hover:text-white"
            style={{
              color: "#39ff14",
              fontFamily: "monospace",
              textDecoration: "none",
              textShadow: "0 0 8px #39ff14",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.textShadow =
                "0 0 20px #39ff14, 0 0 40px #39ff14")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.textShadow = "0 0 8px #39ff14")
            }
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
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
        border: "1px solid rgba(57,255,20,0.5)",
        boxShadow: "0 0 20px rgba(57,255,20,0.1), inset 0 0 30px rgba(0,0,0,0.5)",
        background: "rgba(0,10,2,0.9)",
        borderRadius: "4px",
      }}
    >
      <div
        className="absolute -top-3 left-4 px-2 text-xs tracking-widest"
        style={{
          color: "#39ff14",
          fontFamily: "monospace",
          background: "rgb(0,10,2)",
          textShadow: "0 0 10px #39ff14",
        }}
      >
        [ {title} ]
      </div>
      {children}
    </div>
  );
}

function SkillBar({ skill, level, delay }: { skill: string; level: number; delay: number }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(level), delay);
    return () => clearTimeout(t);
  }, [level, delay]);

  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1">
        <span style={{ color: "#39ff14", fontFamily: "monospace", fontSize: "12px" }}>
          {skill}
        </span>
        <span style={{ color: "#39ff14", fontFamily: "monospace", fontSize: "11px", opacity: 0.7 }}>
          {level}/100
        </span>
      </div>
      <div
        className="w-full h-2 relative overflow-hidden"
        style={{ background: "rgba(57,255,20,0.1)", border: "1px solid rgba(57,255,20,0.3)" }}
      >
        <div
          className="h-full transition-all duration-1000"
          style={{
            width: `${width}%`,
            background: "linear-gradient(90deg, #004400, #39ff14)",
            boxShadow: "0 0 8px #39ff14",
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
              background: "rgba(0,10,2,0.8)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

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
  },
  {
    id: "PROJ-002",
    name: "PIP-BOY ANALYTICS",
    desc: "Full-stack data visualization platform with AI-powered insights. Processes 10M events/day.",
    tech: ["React", "D3.js", "Python"],
    status: "OPERATIONAL",
    year: "2025",
  },
  {
    id: "PROJ-003",
    name: "STIMPAK API",
    desc: "High-throughput REST & GraphQL API serving 50k concurrent connections. 99.9% uptime.",
    tech: ["Node.js", "GraphQL", "Redis"],
    status: "ACTIVE",
    year: "2024",
  },
  {
    id: "PROJ-004",
    name: "NUKA-WORLD CMS",
    desc: "Headless CMS with AI content generation, multi-tenant architecture, and real-time collaboration.",
    tech: ["Next.js", "PostgreSQL", "AI"],
    status: "ACTIVE",
    year: "2024",
  },
];

const posts = [
  {
    date: "2026.03.15",
    title: "Building Real-Time Systems at Scale",
    excerpt: "How I designed a message queue that survived 200k concurrent users — and the lessons from what broke first.",
    tags: ["ARCHITECTURE", "PERFORMANCE"],
  },
  {
    date: "2026.02.28",
    title: "Three.js & WebGL: From Zero to Vault",
    excerpt: "A deep dive into 3D web graphics, shader programming, and creating interactive experiences that run at 60fps.",
    tags: ["THREE.JS", "WEBGL"],
  },
  {
    date: "2026.01.10",
    title: "The Art of the API Contract",
    excerpt: "OpenAPI-first development changed how I ship software. Here's why contract-first is the only way to build.",
    tags: ["API DESIGN", "DX"],
  },
];

export function FalloutPortfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const el = document.getElementById("portfolio-scroll");
    if (!el) return;
    const handler = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);

  const [contactForm, setContactForm] = useState({ name: "", msg: "" });
  const [sent, setSent] = useState(false);

  return (
    <div
      style={{
        background: "#000a00",
        minHeight: "100vh",
        color: "#39ff14",
        fontFamily: "monospace",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <ScanlineOverlay />
      <CRTVignette />
      <NavBar />

      <div
        id="portfolio-scroll"
        ref={scrollRef}
        style={{ height: "100vh", overflowY: "auto", position: "relative" }}
      >
        {/* HERO */}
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
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
              <Suspense fallback={null}>
                <Scene scrollY={scrollY} />
              </Suspense>
            </Canvas>
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 10,
              textAlign: "center",
              padding: "2rem",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "8px",
                opacity: 0.7,
                marginBottom: "1rem",
                color: "#39ff14",
              }}
            >
              ◄ VAULT-TEC INDUSTRIES — TERMINAL SYSTEM 3.7.1 ►
            </div>
            <h1
              style={{
                fontSize: "clamp(3rem, 8vw, 7rem)",
                fontWeight: 900,
                lineHeight: 1,
                margin: 0,
                color: "#39ff14",
                textShadow: "0 0 30px #39ff14, 0 0 60px rgba(57,255,20,0.5)",
                letterSpacing: "0.05em",
              }}
            >
              <GlitchText text="JOHN" />
              <br />
              <span style={{ fontSize: "0.65em", opacity: 0.9 }}>
                <GlitchText text="WANDERER" />
              </span>
            </h1>
            <div
              style={{
                fontSize: "14px",
                letterSpacing: "6px",
                marginTop: "1.5rem",
                opacity: 0.8,
              }}
            >
              <TypewriterText text="// SOFTWARE ENGINEER & DIGITAL WASTELAND ARCHITECT" delay={500} />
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
              <button
                style={{
                  padding: "12px 32px",
                  background: "transparent",
                  border: "1px solid #39ff14",
                  color: "#39ff14",
                  fontFamily: "monospace",
                  fontSize: "12px",
                  letterSpacing: "4px",
                  cursor: "pointer",
                  boxShadow: "0 0 15px rgba(57,255,20,0.3)",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = "rgba(57,255,20,0.15)";
                  (e.target as HTMLElement).style.boxShadow = "0 0 30px rgba(57,255,20,0.6)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = "transparent";
                  (e.target as HTMLElement).style.boxShadow = "0 0 15px rgba(57,255,20,0.3)";
                }}
              >
                ► VIEW MY WORK
              </button>
              <button
                style={{
                  padding: "12px 32px",
                  background: "transparent",
                  border: "1px solid rgba(57,255,20,0.4)",
                  color: "rgba(57,255,20,0.7)",
                  fontFamily: "monospace",
                  fontSize: "12px",
                  letterSpacing: "4px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                ◄ CONTACT ME
              </button>
            </div>
            <div
              style={{
                position: "absolute",
                bottom: "2rem",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: "12px",
                opacity: 0.5,
                animation: "bounce 2s infinite",
              }}
            >
              ▼ SCROLL TO EXPLORE WASTELAND
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}
        >
          <div
            style={{
              fontSize: "11px",
              letterSpacing: "6px",
              opacity: 0.5,
              marginBottom: "0.5rem",
            }}
          >
            ◄ SECTION 01 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "0 0 20px rgba(57,255,20,0.5)",
              marginBottom: "3rem",
            }}
          >
            ABOUT.EXE
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
            <PipBoyPanel title="DWELLER PROFILE" className="p-6">
              <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start", paddingTop: "0.5rem" }}>
                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    border: "2px solid #39ff14",
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                    boxShadow: "0 0 20px rgba(57,255,20,0.4)",
                    background: "rgba(57,255,20,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "40px",
                  }}
                >
                  👤
                </div>
                <div>
                  <div style={{ fontSize: "11px", opacity: 0.6, marginBottom: "4px" }}>DESIGNATION:</div>
                  <div style={{ fontSize: "18px", fontWeight: "bold", textShadow: "0 0 10px #39ff14" }}>
                    John Wanderer
                  </div>
                  <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "8px", marginBottom: "4px" }}>
                    SPECIALIZATION:
                  </div>
                  <div style={{ fontSize: "13px" }}>Full-Stack Engineer</div>
                  <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "8px", marginBottom: "4px" }}>
                    VAULT:
                  </div>
                  <div style={{ fontSize: "13px" }}>San Francisco, CA</div>
                  <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "8px", marginBottom: "4px" }}>
                    EXPERIENCE:
                  </div>
                  <div style={{ fontSize: "13px" }}>7 YEARS IN THE WASTELAND</div>
                </div>
              </div>
            </PipBoyPanel>

            <PipBoyPanel title="TRANSMISSION" className="p-6">
              <div style={{ paddingTop: "0.5rem" }}>
                <div style={{ fontSize: "12px", lineHeight: 1.8, opacity: 0.9 }}>
                  <TypewriterText
                    text="> HELLO WORLD. I am a software engineer who builds scalable, performant web applications that survive the post-apocalyptic demands of modern users."
                    delay={200}
                  />
                </div>
                <div
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "12px",
                    lineHeight: 1.8,
                    opacity: 0.8,
                  }}
                >
                  I specialize in full-stack development, interactive 3D experiences, and distributed systems. When not coding, I'm exploring the wastelands of emerging tech.
                </div>
                <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {["Open Source", "3D Web", "Systems Design", "Performance"].map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "3px 10px",
                        border: "1px solid rgba(57,255,20,0.4)",
                        fontSize: "10px",
                        letterSpacing: "2px",
                        color: "rgba(57,255,20,0.8)",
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
                ].map(({ stat, name, val, desc }) => (
                  <div key={stat} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                    <div
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        border: "2px solid #39ff14",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "22px",
                        fontWeight: "bold",
                        boxShadow: "0 0 15px rgba(57,255,20,0.4)",
                        background: "rgba(57,255,20,0.05)",
                      }}
                    >
                      {val}
                    </div>
                    <div style={{ fontSize: "10px", letterSpacing: "1px", opacity: 0.8 }}>{stat}</div>
                    <div style={{ fontSize: "8px", opacity: 0.5, letterSpacing: "1px" }}>{desc}</div>
                  </div>
                ))}
              </div>
            </PipBoyPanel>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}
        >
          <div style={{ fontSize: "11px", letterSpacing: "6px", opacity: 0.5, marginBottom: "0.5rem" }}>
            ◄ SECTION 02 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "0 0 20px rgba(57,255,20,0.5)",
              marginBottom: "3rem",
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
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  paddingTop: "1rem",
                }}
              >
                {[
                  "React", "Next.js", "TypeScript", "Node.js", "Python", "Rust",
                  "PostgreSQL", "MongoDB", "Redis", "Docker", "Kubernetes", "AWS",
                  "Three.js", "WebGL", "WebRTC", "GraphQL", "REST", "gRPC",
                  "Git", "CI/CD", "Linux", "Vim",
                ].map((tech) => (
                  <div
                    key={tech}
                    style={{
                      padding: "6px 14px",
                      border: "1px solid rgba(57,255,20,0.4)",
                      fontSize: "11px",
                      letterSpacing: "2px",
                      background: "rgba(57,255,20,0.05)",
                      cursor: "default",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.background = "rgba(57,255,20,0.15)";
                      (e.target as HTMLElement).style.boxShadow = "0 0 15px rgba(57,255,20,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.background = "rgba(57,255,20,0.05)";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </PipBoyPanel>
          </div>
        </section>

        {/* WORK */}
        <section
          id="work"
          style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}
        >
          <div style={{ fontSize: "11px", letterSpacing: "6px", opacity: 0.5, marginBottom: "0.5rem" }}>
            ◄ SECTION 03 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "0 0 20px rgba(57,255,20,0.5)",
              marginBottom: "3rem",
            }}
          >
            MY.WORK
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {projects.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid rgba(57,255,20,0.3)",
                  padding: "1.5rem",
                  background: "rgba(0,10,2,0.8)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(57,255,20,0.7)";
                  el.style.boxShadow = "0 0 30px rgba(57,255,20,0.15)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(57,255,20,0.3)";
                  el.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                  <span style={{ fontSize: "10px", opacity: 0.5, letterSpacing: "3px" }}>{p.id}</span>
                  <span
                    style={{
                      fontSize: "9px",
                      letterSpacing: "2px",
                      padding: "2px 8px",
                      border: "1px solid rgba(57,255,20,0.5)",
                      color: p.status === "OPERATIONAL" ? "#39ff14" : "#aaff44",
                    }}
                  >
                    ● {p.status}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "bold",
                    marginBottom: "0.75rem",
                    letterSpacing: "4px",
                    textShadow: "0 0 10px rgba(57,255,20,0.5)",
                  }}
                >
                  {p.name}
                </h3>
                <p style={{ fontSize: "12px", lineHeight: 1.7, opacity: 0.75, marginBottom: "1rem" }}>
                  {p.desc}
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "10px",
                        padding: "2px 8px",
                        background: "rgba(57,255,20,0.1)",
                        border: "1px solid rgba(57,255,20,0.2)",
                        letterSpacing: "1px",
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
                    opacity: 0.4,
                    letterSpacing: "2px",
                  }}
                >
                  {p.year}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BLOG */}
        <section
          id="blog"
          style={{ padding: "6rem 4rem", maxWidth: "1100px", margin: "0 auto" }}
        >
          <div style={{ fontSize: "11px", letterSpacing: "6px", opacity: 0.5, marginBottom: "0.5rem" }}>
            ◄ SECTION 04 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "0 0 20px rgba(57,255,20,0.5)",
              marginBottom: "3rem",
            }}
          >
            BLOG.LOG
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {posts.map((post, i) => (
              <PipBoyPanel key={i} title={`ENTRY-${String(i + 1).padStart(3, "0")}`} className="p-6">
                <div style={{ paddingTop: "0.5rem", display: "flex", gap: "2rem" }}>
                  <div
                    style={{
                      width: "80px",
                      flexShrink: 0,
                      fontSize: "10px",
                      opacity: 0.6,
                      letterSpacing: "1px",
                      lineHeight: 1.5,
                    }}
                  >
                    {post.date.split(".").join("\n.")}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3
                      style={{
                        fontSize: "16px",
                        fontWeight: "bold",
                        letterSpacing: "2px",
                        marginBottom: "0.5rem",
                        textShadow: "0 0 10px rgba(57,255,20,0.3)",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.textShadow = "0 0 20px rgba(57,255,20,0.7)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.textShadow = "0 0 10px rgba(57,255,20,0.3)")
                      }
                    >
                      {post.title}
                    </h3>
                    <p style={{ fontSize: "12px", lineHeight: 1.7, opacity: 0.75, marginBottom: "0.75rem" }}>
                      {post.excerpt}
                    </p>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            fontSize: "9px",
                            padding: "2px 8px",
                            border: "1px solid rgba(57,255,20,0.3)",
                            letterSpacing: "2px",
                            opacity: 0.7,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ flexShrink: 0, alignSelf: "center" }}>
                    <span style={{ fontSize: "18px", opacity: 0.4 }}>►</span>
                  </div>
                </div>
              </PipBoyPanel>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          style={{ padding: "6rem 4rem", maxWidth: "700px", margin: "0 auto" }}
        >
          <div style={{ fontSize: "11px", letterSpacing: "6px", opacity: 0.5, marginBottom: "0.5rem" }}>
            ◄ SECTION 05 ►
          </div>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: 900,
              letterSpacing: "0.1em",
              textShadow: "0 0 20px rgba(57,255,20,0.5)",
              marginBottom: "3rem",
            }}
          >
            CONTACT.TX
          </h2>
          <PipBoyPanel title="OPEN CHANNEL" className="p-8">
            {sent ? (
              <div style={{ paddingTop: "1rem", textAlign: "center", padding: "3rem 1rem" }}>
                <div style={{ fontSize: "40px", marginBottom: "1rem" }}>📡</div>
                <div style={{ fontSize: "14px", letterSpacing: "4px", textShadow: "0 0 20px #39ff14" }}>
                  TRANSMISSION RECEIVED
                </div>
                <div style={{ fontSize: "11px", opacity: 0.6, marginTop: "0.5rem" }}>
                  I'll respond within 24 hours, Wasteland time.
                </div>
              </div>
            ) : (
              <div style={{ paddingTop: "1rem" }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ fontSize: "11px", letterSpacing: "3px", opacity: 0.7, display: "block", marginBottom: "8px" }}>
                    IDENTIFICATION:
                  </label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Enter your designation..."
                    style={{
                      width: "100%",
                      background: "rgba(57,255,20,0.05)",
                      border: "1px solid rgba(57,255,20,0.4)",
                      color: "#39ff14",
                      fontFamily: "monospace",
                      fontSize: "13px",
                      padding: "10px 14px",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <label style={{ fontSize: "11px", letterSpacing: "3px", opacity: 0.7, display: "block", marginBottom: "8px" }}>
                    TRANSMISSION:
                  </label>
                  <textarea
                    value={contactForm.msg}
                    onChange={(e) => setContactForm((f) => ({ ...f, msg: e.target.value }))}
                    placeholder="Compose your message..."
                    rows={5}
                    style={{
                      width: "100%",
                      background: "rgba(57,255,20,0.05)",
                      border: "1px solid rgba(57,255,20,0.4)",
                      color: "#39ff14",
                      fontFamily: "monospace",
                      fontSize: "13px",
                      padding: "10px 14px",
                      outline: "none",
                      resize: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <button
                  onClick={() => setSent(true)}
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: "transparent",
                    border: "1px solid #39ff14",
                    color: "#39ff14",
                    fontFamily: "monospace",
                    fontSize: "12px",
                    letterSpacing: "6px",
                    cursor: "pointer",
                    boxShadow: "0 0 15px rgba(57,255,20,0.2)",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.background = "rgba(57,255,20,0.1)";
                    (e.target as HTMLElement).style.boxShadow = "0 0 30px rgba(57,255,20,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.background = "transparent";
                    (e.target as HTMLElement).style.boxShadow = "0 0 15px rgba(57,255,20,0.2)";
                  }}
                >
                  ► SEND TRANSMISSION
                </button>
                <div
                  style={{
                    marginTop: "2rem",
                    paddingTop: "1.5rem",
                    borderTop: "1px solid rgba(57,255,20,0.2)",
                    display: "flex",
                    justifyContent: "space-around",
                  }}
                >
                  {[
                    { label: "EMAIL", value: "john@vault13.dev" },
                    { label: "GITHUB", value: "github.com/jwanderer" },
                    { label: "LINKEDIN", value: "in/johnwanderer" },
                  ].map(({ label, value }) => (
                    <div key={label} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "9px", letterSpacing: "3px", opacity: 0.5, marginBottom: "4px" }}>{label}</div>
                      <div style={{ fontSize: "11px", opacity: 0.8 }}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </PipBoyPanel>
        </section>

        {/* FOOTER */}
        <footer
          style={{
            padding: "2rem 4rem",
            borderTop: "1px solid rgba(57,255,20,0.2)",
            textAlign: "center",
            fontSize: "11px",
            opacity: 0.5,
            letterSpacing: "3px",
          }}
        >
          <div>VAULT-TEC INDUSTRIES © 2077 — ALL RIGHTS RESERVED</div>
          <div style={{ marginTop: "4px" }}>WAR. WAR NEVER CHANGES.</div>
        </footer>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #000a00; }
        ::-webkit-scrollbar-thumb { background: rgba(57,255,20,0.4); border-radius: 3px; }
        input::placeholder, textarea::placeholder { color: rgba(57,255,20,0.3); }
      `}</style>
    </div>
  );
}
