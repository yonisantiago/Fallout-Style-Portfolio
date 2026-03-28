import { useRef, useState, useMemo, Suspense, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";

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

  useFrame(() => {
    const openAngle = Math.min(scrollY / 400, 1) * Math.PI * 0.6;
    if (outerRef.current) outerRef.current.rotation.z = openAngle;
    if (innerRef.current) innerRef.current.rotation.z = -openAngle * 0.7;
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
        <meshStandardMaterial
          color="#1a2e1a"
          metalness={0.4}
          roughness={0.6}
          emissive="#004400"
          emissiveIntensity={0.3}
        />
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
        <mesh key={i} rotation={[0, (i * Math.PI * 2) / 3, (Math.PI / 4) * i]}>
          <torusGeometry args={[0.7, 0.02, 8, 64]} />
          <meshStandardMaterial
            color="#39ff14"
            emissive="#39ff14"
            emissiveIntensity={0.3}
            transparent
            opacity={0.7}
          />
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

function CSSFallback() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: "#000a00",
      }}
    >
      {Array.from({ length: 80 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: Math.random() * 2 + 1 + "px",
            height: Math.random() * 2 + 1 + "px",
            borderRadius: "50%",
            background: "#39ff14",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            opacity: Math.random() * 0.7 + 0.1,
            boxShadow: "0 0 4px #39ff14",
            animation: `twinkle ${2 + Math.random() * 4}s ease-in-out ${Math.random() * 3}s infinite`,
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "280px",
            height: "280px",
            position: "relative",
          }}
        >
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: "100%",
                height: "2px",
                background: "rgba(107,90,58,0.8)",
                transformOrigin: "left center",
                transform: `translateY(-50%) rotate(${i * 45}deg)`,
                animation: `spinSpoke 8s linear infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              inset: "10%",
              borderRadius: "50%",
              border: "12px solid #8b7355",
              boxShadow: "0 0 20px rgba(139,115,85,0.4), inset 0 0 20px rgba(0,0,0,0.8)",
              animation: "spinOuter 6s linear infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "25%",
              borderRadius: "50%",
              border: "8px solid #a0855a",
              animation: "spinInner 4s linear infinite reverse",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: "36%",
              borderRadius: "50%",
              background: "rgba(0,30,0,0.9)",
              border: "1px solid rgba(57,255,20,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "60%",
                height: "60%",
                background: "rgba(57,255,20,0.08)",
                borderRadius: "50%",
                border: "1px solid rgba(57,255,20,0.2)",
                boxShadow: "0 0 15px rgba(57,255,20,0.3)",
              }}
            />
          </div>
        </div>
      </div>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.5); }
        }
        @keyframes spinOuter {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinInner {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinSpoke {
          from { transform: translateY(-50%) rotate(var(--base-angle, 0deg)); }
          to { transform: translateY(-50%) rotate(calc(var(--base-angle, 0deg) + 360deg)); }
        }
      `}</style>
    </div>
  );
}

export function HeroCanvas({ scrollY }: { scrollY: number }) {
  const [webglFailed, setWebglFailed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglFailed(true);
    } catch {
      setWebglFailed(true);
    }
    setChecked(true);
  }, []);

  if (!checked) return null;

  if (webglFailed) return <CSSFallback />;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      onCreated={({ gl }) => {
        if (!gl) setWebglFailed(true);
      }}
    >
      <Suspense fallback={null}>
        <Scene scrollY={scrollY} />
      </Suspense>
    </Canvas>
  );
}
