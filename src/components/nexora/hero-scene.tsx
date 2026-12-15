import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useSceneActive } from "@/hooks/use-scene-active";

function NeuralObject({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const orbital = useRef<THREE.Group>(null);
  const nodes = useMemo<[number, number, number][]>(() => Array.from({ length: 64 }, (_, index) => {
    const y = 1 - index / 63 * 2; const radius = Math.sqrt(Math.max(0, 1 - y * y)); const theta = index * 2.399963;
    return [Math.cos(theta) * radius * 1.52, y * 1.52, Math.sin(theta) * radius * 1.52];
  }), []);
  const connections = useMemo(() => nodes.flatMap((point, i) => nodes.slice(i + 1).filter(other => Math.hypot(point[0] - other[0], point[1] - other[1], point[2] - other[2]) < 0.67).map(other => [point, other] as [[number, number, number], [number, number, number]])), [nodes]);
  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return;
    const step = Math.min(delta, 0.05);
    group.current.rotation.y += step * 0.08;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.18, 2, step);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -state.pointer.x * 0.12, 2, step);
    if (orbital.current) orbital.current.rotation.y -= step * 0.12;
  });
  return <group ref={group} rotation={[0.1, -0.3, -0.08]}>
    <mesh><sphereGeometry args={[1.43, 48, 32]} /><meshPhysicalMaterial color="#102d67" emissive="#103e91" emissiveIntensity={0.3} metalness={0.25} roughness={0.2} transparent opacity={0.5} clearcoat={1} side={THREE.FrontSide} /></mesh>
    <mesh><sphereGeometry args={[1.45, 24, 16]} /><meshBasicMaterial color="#3478ff" wireframe transparent opacity={0.09} /></mesh>
    {connections.map((points, index) => <Line key={index} points={points} color={index % 5 === 0 ? "#a855f7" : "#22d3ee"} transparent opacity={0.3} lineWidth={0.6} />)}
    {nodes.map((position, index) => <mesh key={index} position={position}><sphereGeometry args={[index % 7 === 0 ? 0.045 : 0.024, 8, 8]} /><meshBasicMaterial color={index % 4 === 0 ? "#a855f7" : "#67e8f9"} toneMapped={false} /></mesh>)}
    <group ref={orbital}>
      {[0, 1, 2].map(i => <group key={i} rotation={[1.15 + i * 0.35, i * 0.55, i * 0.7]}><mesh><torusGeometry args={[1.85 + i * 0.18, i === 0 ? 0.016 : 0.008, 6, 100]} /><meshBasicMaterial color={i === 1 ? "#8b5cf6" : "#3478ff"} transparent opacity={i === 0 ? 0.8 : 0.4} /></mesh><mesh position={[1.85 + i * 0.18, 0, 0]}><sphereGeometry args={[0.055, 12, 12]} /><meshBasicMaterial color="#b3f3ff" /></mesh></group>)}
    </group>
    <Sparkles count={reducedMotion ? 20 : 65} scale={[6, 5, 4]} size={2} speed={reducedMotion ? 0 : 0.15} color="#6bafff" opacity={0.6} />
  </group>;
}
function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => { if (!done.current) { done.current = true; onReady(); } });
  return null;
}
export default function HeroScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const [ready, setReady] = useState(false);
  const { ref, active } = useSceneActive();
  return <div ref={ref} className="size-full" data-scene-ready={ready ? "true" : undefined}>
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.3], fov: 45 }} frameloop={!active || reducedMotion ? "demand" : "always"} gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}>
      <ambientLight intensity={1.2} /><pointLight position={[3, 4, 4]} intensity={30} color="#22d3ee" /><pointLight position={[-4, -2, 3]} intensity={20} color="#8b5cf6" />
      <NeuralObject reducedMotion={reducedMotion} /><FirstFrame onReady={() => setReady(true)} />
    </Canvas>
  </div>;
}
