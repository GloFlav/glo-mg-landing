"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, PerformanceMonitor } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Mesh } from "three";

function Blob() {
  const ref = useRef<Mesh>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    current.current.x += (target.current.x - current.current.x) * 0.06;
    current.current.y += (target.current.y - current.current.y) * 0.06;
    ref.current.rotation.y += delta * 0.18;
    ref.current.rotation.x = current.current.y * 0.35;
    ref.current.position.x = current.current.x * 0.25;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.35, 24]} />
      <MeshTransmissionMaterial
        thickness={0.6}
        roughness={0.05}
        transmission={1}
        ior={1.45}
        chromaticAberration={0.05}
        anisotropy={0.3}
        distortion={0.2}
        distortionScale={0.5}
        temporalDistortion={0.1}
      />
    </mesh>
  );
}

export default function Hero3D() {
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 4], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <PerformanceMonitor
        onDecline={() => setDpr([1, 1.25])}
        onIncline={() => setDpr([1, 2])}
      />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={0.8} />
      <Environment preset="city" />
      <Blob />
    </Canvas>
  );
}
