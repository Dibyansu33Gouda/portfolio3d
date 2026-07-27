import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Icosahedron, Environment } from "@react-three/drei";
import * as THREE from "three";

/**
 * The signature element: a faceted copper crystal that rotates ambiently,
 * drifts toward the cursor, and locks part of its rotation to scroll
 * progress on the Home page. Kept lightweight — single low-poly mesh,
 * no heavy textures, so it stays performant on mobile.
 */
function Crystal({ scrollProgress }: { scrollProgress: React.RefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Ambient rotation
    meshRef.current.rotation.y += delta * 0.15;

    // Cursor-reactive tilt (subtle, not a full drag control)
    const { x, y } = state.pointer;
    targetRotation.current.x = THREE.MathUtils.lerp(
      targetRotation.current.x,
      y * 0.25,
      0.05
    );
    targetRotation.current.y = THREE.MathUtils.lerp(
      targetRotation.current.y,
      x * 0.25,
      0.05
    );
    meshRef.current.rotation.x = targetRotation.current.x + (scrollProgress.current ?? 0) * 2;

    // Gentle bob
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
  });

  return (
    <Icosahedron ref={meshRef} args={[1.6, 0]}>
      <meshStandardMaterial
        color="#c17a4d"
        metalness={0.85}
        roughness={0.25}
        flatShading
      />
    </Icosahedron>
  );
}

export default function CrystalScene({
  scrollProgress,
}: {
  scrollProgress: React.RefObject<number>;
}) {
  const dpr = useMemo<[number, number]>(() => [1, 1.75], []); // cap pixel ratio for perf

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} color="#e0955f" />
      <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#4a4038" />
      <Crystal scrollProgress={scrollProgress} />
      <Environment preset="city" />
    </Canvas>
  );
}
