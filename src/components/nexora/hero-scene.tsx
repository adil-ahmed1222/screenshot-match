import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function NeuralObject({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodes = useMemo<[number, number, number][]>(() => Array.from({ length: 24 }, (_, index) => {
    const y = 1 - (index / 23) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = index * 2.399963;
    return [Math.cos(theta) * radius * 1.65, y * 1.65, Math.sin(theta) * radius * 1.65];
  }), []);

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;
    const step = Math.min(delta, 0.05);
    group.current.rotation.y += step * 0.09;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.12, 0.035);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.08, 0.035);
    if (core.current) core.current.rotation.y -= step * 0.12;
  });

  return (
    <group ref={group} rotation={[0.1, -0.3, -0.08]}>
      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={reducedMotion ? 0 : 0.15} floatIntensity={reducedMotion ? 0 : 0.35}>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.32, 2]} />
          <meshStandardMaterial color="#111d3b" emissive="#234ec2" emissiveIntensity={0.36} metalness={0.72} roughness={0.24} transparent opacity={0.9} />
        </mesh>
        <mesh scale={1.02}>
          <icosahedronGeometry args={[1.32, 2]} />
          <meshBasicMaterial color="#72b9ff" wireframe transparent opacity={0.24} />
        </mesh>
        <mesh rotation={[Math.PI / 2.6, 0.2, 0.3]}>
          <torusGeometry args={[2.05, 0.012, 8, 160]} />
          <meshBasicMaterial color="#6f8cff" transparent opacity={0.65} />
        </mesh>
        <mesh rotation={[Math.PI / 1.8, -0.4, 0.8]}>
          <torusGeometry args={[2.25, 0.008, 8, 160]} />
          <meshBasicMaterial color="#a774ff" transparent opacity={0.4} />
        </mesh>
        {nodes.map((position, index) => (
          <group key={index}>
            <mesh position={position}>
              <sphereGeometry args={[index % 4 === 0 ? 0.065 : 0.04, 12, 12]} />
              <meshBasicMaterial color={index % 3 === 0 ? "#54e2ff" : index % 3 === 1 ? "#6688ff" : "#ac76ff"} />
            </mesh>
            {index % 2 === 0 && <Line points={[position, nodes[(index + 5) % nodes.length] ?? [0, 0, 0]]} color="#5687df" transparent opacity={0.28} lineWidth={0.55} />}
          </group>
        ))}
        <Sparkles count={reducedMotion ? 24 : 56} scale={6} size={1.5} speed={reducedMotion ? 0 : 0.18} color="#79cfff" opacity={0.55} />
      </Float>
    </group>
  );
}

export default function HeroScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [ready, setReady] = useState(false);
  return (
    <div className="size-full" data-scene-ready={ready ? "true" : undefined}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.2], fov: 46 }} frameloop={reducedMotion ? "demand" : "always"} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} onCreated={() => setReady(true)}>
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 4, 5]} intensity={38} color="#5c8cff" />
        <pointLight position={[-4, -2, 3]} intensity={28} color="#a058ff" />
        <NeuralObject reducedMotion={reducedMotion} />
        <Environment>
          <Lightformer intensity={1.5} position={[0, 4, 3]} scale={[8, 4, 1]} color="#90baff" />
          <Lightformer intensity={1} position={[-4, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} color="#aa7cff" />
        </Environment>
      </Canvas>
    </div>
  );
}
