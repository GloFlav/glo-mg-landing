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
    current.current.x += (target.current.x - current.current.x) * 0.05;
    current.current.y += (target.current.y - current.current.y) * 0.05;
    ref.current.rotation.y += delta * 0.12;
    ref.current.rotation.x = current.current.y * 0.25;
    ref.current.position.x = current.current.x * 0.12;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.85, 32]} />
      <MeshTransmissionMaterial
        thickness={0.35}
        roughness={0.02}
        transmission={1}
        ior={1.35}
        chromaticAberration={0.04}
        anisotropy={0.2}
        distortion={0.15}
        distortionScale={0.3}
        temporalDistortion={0.04}
        color="#ffffff"
        attenuationColor="#e8e2d4"
        attenuationDistance={1.2}
      />
    </mesh>
  );
}

export default function Hero3D() {
  const [dpr, setDpr] = useState<[number, number]>([1, 2]);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 3.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!absolute inset-0"
    >
      <PerformanceMonitor
        onDecline={() => setDpr([1, 1.25])}
        onIncline={() => setDpr([1, 2])}
      />
      <ambientLight intensity={1.1} />
      <directionalLight position={[2, 3, 4]} intensity={0.9} color="#ffffff" />
      <directionalLight position={[-3, -2, -1]} intensity={0.3} color="#f8e8d0" />
      <Environment preset="studio" />
      <Blob />
    </Canvas>
  );
}
