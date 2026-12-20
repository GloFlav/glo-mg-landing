"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Center, Float, useGLTF, useTexture } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type BrandKey = "guil" | "maoutou" | "aia" | "gasymind" | "flavien" | "pensily";

// Palette: everything stays in the blue family so the carousel reads as one system.
const NAVY = "#001d7c";
const FIELD = "#0056f8";
const SKY = "#6fa3ff";
const ICE = "#e5eef9";

const TARGET_SIZE = 2.4;

function AutoSpin({ children, speed = 0.4 }: { children: React.ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed;
  });
  return <group ref={ref}>{children}</group>;
}

// Walk a GLB scene and remap every material into the blue family while keeping
// the original luminance of each element — so a burger reads as a burger (bread
// pale, meat darker, cheese bright) but entirely in shades of blue.
const BLUE_HUE = 0.62; // ~220°, between navy and field
const BLUE_SAT = 0.72;

function remapToBlueMonochrome(originalColor: THREE.Color | null | undefined): THREE.Color {
  const hsl = { h: 0, s: 0, l: 0.5 };
  if (originalColor) originalColor.getHSL(hsl);
  // Clamp luminance so nothing disappears into pure black or burns to pure white.
  const l = Math.max(0.14, Math.min(0.82, hsl.l));
  return new THREE.Color().setHSL(BLUE_HUE, BLUE_SAT, l);
}

function remapMaterial(src: THREE.Material): THREE.MeshStandardMaterial {
  const srcStd = src as THREE.MeshStandardMaterial;
  const srcColor =
    (srcStd && (srcStd.color as THREE.Color | undefined)) ||
    new THREE.Color("#808080");
  return new THREE.MeshStandardMaterial({
    color: remapToBlueMonochrome(srcColor),
    metalness: 0.18,
    roughness: 0.48,
  });
}

function useBlueTintedScene(scene: THREE.Object3D) {
  return useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(remapMaterial);
        } else {
          mesh.material = remapMaterial(mesh.material);
        }
      }
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    clone.scale.setScalar(TARGET_SIZE / maxDim);
    return clone;
  }, [scene]);
}

function GLBModel({
  url,
  rotation = [0, 0, 0] as [number, number, number],
  spin = 0.4,
}: {
  url: string;
  rotation?: [number, number, number];
  spin?: number;
}) {
  const { scene } = useGLTF(url);
  const tinted = useBlueTintedScene(scene);
  return (
    <AutoSpin speed={spin}>
      <Center>
        <primitive object={tinted} rotation={rotation} />
      </Center>
    </AutoSpin>
  );
}

function GuilPlatform() {
  return <GLBModel url="/models/food.glb" spin={0.35} />;
}

function MaoutouPlatform() {
  return <GLBModel url="/models/vespa.glb" rotation={[0, -0.3, 0]} spin={0.4} />;
}

function AiaPlatform() {
  return <GLBModel url="/models/hammer.glb" rotation={[0, 0, -0.4]} spin={0.35} />;
}

// Abstract AI sphere: a navy core, two orbiting rings, a faint halo. No GLB, pure primitives.
function GasyMindPlatform() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ringARef.current) ringARef.current.rotation.z += delta * 0.6;
    if (ringBRef.current) {
      ringBRef.current.rotation.x += delta * 0.4;
      ringBRef.current.rotation.y += delta * 0.3;
    }
    if (coreRef.current) {
      const t = performance.now() * 0.001;
      const s = 1 + Math.sin(t * 1.4) * 0.03;
      coreRef.current.scale.setScalar(s);
    }
  });
  const r = TARGET_SIZE * 0.32;
  return (
    <group>
      <mesh ref={coreRef} castShadow>
        <sphereGeometry args={[r, 48, 48]} />
        <meshStandardMaterial color={NAVY} metalness={0.4} roughness={0.25} />
      </mesh>
      <mesh>
        <sphereGeometry args={[r * 1.35, 48, 48]} />
        <meshStandardMaterial color={FIELD} transparent opacity={0.08} />
      </mesh>
      <mesh ref={ringARef} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[r * 1.7, 0.035, 16, 96]} />
        <meshStandardMaterial color={FIELD} metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh ref={ringBRef} rotation={[0, Math.PI / 3, 0]}>
        <torusGeometry args={[r * 2.05, 0.025, 16, 96]} />
        <meshStandardMaterial color={SKY} metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Satellites around the core */}
      {[0, 1, 2].map((i) => {
        const angle = (i / 3) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r * 2.3, Math.sin(angle) * r * 0.6, Math.sin(angle) * r * 2.3]}
            castShadow
          >
            <sphereGeometry args={[0.08, 24, 24]} />
            <meshStandardMaterial color={ICE} metalness={0.3} roughness={0.4} />
          </mesh>
        );
      })}
    </group>
  );
}

// Convert any loaded image Texture into a monochrome-blue CanvasTexture:
// luminance is preserved, hue is forced into the blue family.
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = h * 6;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0,
    g = 0,
    b = 0;
  if (hp >= 0 && hp < 1) [r, g, b] = [c, x, 0];
  else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const m = l - c / 2;
  return [r + m, g + m, b + m];
}

function buildBlueMonoTexture(image: HTMLImageElement, maskCircle: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = data.data;
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const maskR = Math.min(w, h) * 0.48;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = d[i] / 255;
      const g = d[i + 1] / 255;
      const b = d[i + 2] / 255;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const lclamp = Math.max(0.14, Math.min(0.82, lum));
      const [nr, ng, nb] = hslToRgb(BLUE_HUE, BLUE_SAT, lclamp);
      d[i] = Math.round(nr * 255);
      d[i + 1] = Math.round(ng * 255);
      d[i + 2] = Math.round(nb * 255);
      if (maskCircle) {
        const dx = x - cx;
        const dy = y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > maskR) d[i + 3] = 0;
      }
    }
  }
  ctx.putImageData(data, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildDisplacementTexture(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i] / 255;
    const g = d[i + 1] / 255;
    const b = d[i + 2] / 255;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const v = Math.round(lum * 255);
    d[i] = v;
    d[i + 1] = v;
    d[i + 2] = v;
    d[i + 3] = 255;
  }
  ctx.putImageData(data, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Flavien: a 3D bas-relief medallion generated from the portrait photo.
// Luminance of the photo drives a displacement map so the face literally
// pops out of the disc, like an engraved coin.
function FlavienPlatform() {
  const source = useTexture("/hero/glo-portrait.jpg");
  const { colorTex, dispTex } = useMemo(() => {
    const img = (source.image as HTMLImageElement) || null;
    if (!img || !img.width) {
      return { colorTex: source, dispTex: source };
    }
    return {
      colorTex: buildBlueMonoTexture(img, true) ?? source,
      dispTex: buildDisplacementTexture(img) ?? source,
    };
  }, [source]);

  const outerR = TARGET_SIZE * 0.5;
  const innerR = TARGET_SIZE * 0.42;
  const thickness = 0.14;

  return (
    <AutoSpin speed={0.3}>
      <group>
        {/* Thick navy back disc (the coin body) */}
        <mesh castShadow position={[0, 0, -thickness / 2]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[outerR, outerR, thickness, 72]} />
          <meshStandardMaterial color={NAVY} metalness={0.4} roughness={0.35} />
        </mesh>
        {/* Bas-relief front: dense plane driven by the photo's luminance */}
        <mesh castShadow position={[0, 0, 0.005]}>
          <planeGeometry args={[innerR * 2, innerR * 2, 220, 220]} />
          <meshStandardMaterial
            map={colorTex}
            displacementMap={dispTex}
            displacementScale={0.42}
            displacementBias={-0.08}
            metalness={0.32}
            roughness={0.42}
            transparent
            alphaTest={0.02}
          />
        </mesh>
        {/* Navy outer ring covering the plane's square corners */}
        <mesh position={[0, 0, 0.08]}>
          <ringGeometry args={[innerR * 0.98, outerR * 1.02, 72]} />
          <meshStandardMaterial
            color={NAVY}
            metalness={0.5}
            roughness={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Soft blue halo behind */}
        <mesh position={[0, 0, -thickness - 0.05]}>
          <circleGeometry args={[outerR * 1.25, 64]} />
          <meshStandardMaterial color={FIELD} transparent opacity={0.1} />
        </mesh>
      </group>
    </AutoSpin>
  );
}

// Pencil: "No. 2 Pencil" by Chris Ross (CC-BY, poly.pizza/m/bC4efxuY6_K).
// Credit Chris Ross on the site credits page.
function PensilyPlatform() {
  return <GLBModel url="/models/pencil-v2.glb" rotation={[0, 0, -0.45]} spin={0.5} />;
}

const PLATFORMS: Record<BrandKey, () => React.ReactElement> = {
  guil: GuilPlatform,
  maoutou: MaoutouPlatform,
  aia: AiaPlatform,
  gasymind: GasyMindPlatform,
  flavien: FlavienPlatform,
  pensily: PensilyPlatform,
};

useGLTF.preload("/models/food.glb");
useGLTF.preload("/models/vespa.glb");
useGLTF.preload("/models/hammer.glb");
useGLTF.preload("/models/pencil-v2.glb");

export default function BrandPlatformScene({ brandKey }: { brandKey: string }) {
  const Platform = PLATFORMS[brandKey as BrandKey] ?? FlavienPlatform;
  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.2, 4.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} castShadow shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#c6d6ee" />
      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.35}>
          <Platform />
        </Float>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]} receiveShadow>
          <circleGeometry args={[3, 64]} />
          <shadowMaterial opacity={0.18} />
        </mesh>
      </Suspense>
    </Canvas>
  );
}
