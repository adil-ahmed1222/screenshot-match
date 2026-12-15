import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import type { Course } from "@/data/courses";

function Artwork({ visual, animate }: { visual: Course["visual"]; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (group.current && animate) {
      group.current.rotation.y += Math.min(delta, 0.05) * 0.16;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.12 + 0.12, 0.03);
    }
  });
  const sphere = visual === "science" || visual === "intelligence";
  const bars = visual === "analytics" || visual === "business";
  return <group ref={group} rotation={[0.18, -0.3, 0]}>
    {sphere ? <>
      <mesh><icosahedronGeometry args={[visual === "intelligence" ? 0.84 : 1, 2]} /><meshStandardMaterial color="#173c77" emissive="#3478ff" emissiveIntensity={0.3} metalness={0.6} roughness={0.3} wireframe={visual === "science"} /></mesh>
      <mesh rotation={[0.4, 0, 0.65]}><torusGeometry args={[1.32, 0.018, 8, 70]} /><meshBasicMaterial color="#22d3ee" /></mesh>
      {Array.from({ length: 14 }, (_, i) => { const a = i * 2.399; const y = 1 - i / 6.5; const r = Math.sqrt(Math.max(0, 1 - y * y)); return <mesh key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r]}><sphereGeometry args={[0.045, 8, 8]} /><meshBasicMaterial color={i % 2 ? "#8b5cf6" : "#22d3ee"} /></mesh>; })}
    </> : bars ? <>
      <mesh rotation={[-0.15, 0, 0]} position={[0, 0, -0.3]}><boxGeometry args={[2.7, 1.7, 0.1]} /><meshStandardMaterial color="#0b1230" metalness={0.8} roughness={0.25} /></mesh>
      {[0.45, 0.85, 0.65, 1.25, 1].map((h, i) => <mesh key={i} position={[-0.95 + i * 0.47, h / 2 - 0.65, 0]}><boxGeometry args={[0.25, h, 0.28]} /><meshStandardMaterial color={i % 2 ? "#3478ff" : "#22d3ee"} emissive="#3478ff" emissiveIntensity={0.25} metalness={0.5} roughness={0.24} /></mesh>)}
      <Line points={[[-1, 0.05, 0.4], [-0.5, 0.45, 0.4], [0, 0.28, 0.4], [0.5, 0.7, 0.4], [1, 0.6, 0.4]]} color="#a855f7" lineWidth={2} />
      {visual === "business" && <mesh position={[1.15, 0.8, 0.15]} rotation={[0.15, 0.3, 0]}><torusGeometry args={[0.45, 0.09, 12, 40, Math.PI * 1.65]} /><meshStandardMaterial color="#a855f7" emissive="#8b5cf6" emissiveIntensity={0.4} /></mesh>}
    </> : <>
      {Array.from({ length: visual === "deployment" ? 6 : 5 }, (_, i) => {
        const a = i * Math.PI * 2 / 5;
        const position: [number, number, number] = visual === "deployment" ? [(i % 3 - 1) * 0.8, (Math.floor(i / 3) - 0.5) * 0.8, 0] : [Math.cos(a) * 1.1, Math.sin(a) * 0.85, Math.sin(a) * 0.3];
        return <group key={i}><mesh position={position} rotation={[0.2, 0.3, visual === "tools" ? a : 0]}>{visual === "agents" ? <octahedronGeometry args={[0.3]} /> : <boxGeometry args={[0.48, visual === "deployment" ? 0.28 : 0.48, 0.35]} />}<meshStandardMaterial color={i % 2 ? "#8b5cf6" : "#3478ff"} emissive={i % 2 ? "#8b5cf6" : "#22d3ee"} emissiveIntensity={0.2} roughness={0.24} metalness={0.65} /></mesh><Line points={[position, [0, 0, 0]]} color="#22d3ee" transparent opacity={0.6} lineWidth={1} /></group>;
      })}
      <mesh><sphereGeometry args={[0.23, 16, 16]} /><meshBasicMaterial color="#22d3ee" /></mesh>
    </>}
    <mesh position={[0, -1, -0.4]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[1.6, 0.006, 6, 70]} /><meshBasicMaterial color="#3478ff" transparent opacity={0.5} /></mesh>
  </group>;
}

export default function ProgrammeScene({ visual, active, animate }: { visual: Course["visual"]; active: boolean; animate: boolean }) {
  return <Canvas dpr={1} camera={{ position: [0, 0.3, 4.6], fov: 42 }} frameloop={active && animate ? "always" : "demand"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}><ambientLight intensity={1.4} /><pointLight position={[2, 3, 4]} intensity={22} color="#b9dfff" /><pointLight position={[-3, 0, 2]} intensity={10} color="#8b5cf6" /><Artwork visual={visual} animate={active && animate} /></Canvas>;
}
