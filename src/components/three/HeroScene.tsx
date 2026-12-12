"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createNetwork } from "./network";

const BLUE = new THREE.Color("#7fa8de");
const ORANGE = new THREE.Color("#c9a13b");

function NetworkGraph() {
  const group = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const hubsRef = useRef<THREE.InstancedMesh>(null);
  const network = useMemo(() => createNetwork(), []);

  const plainNodes = useMemo(
    () => network.nodes.filter((_, i) => !network.hubs.includes(i)),
    [network],
  );
  const hubNodes = useMemo(() => network.hubs.map((i) => network.nodes[i]), [network]);

  const lineGeometry = useMemo(() => {
    const positions = new Float32Array(network.edges.length * 6);
    network.edges.forEach(([a, b], k) => {
      positions.set(network.nodes[a], k * 6);
      positions.set(network.nodes[b], k * 6 + 3);
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geometry;
  }, [network]);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    plainNodes.forEach((p, i) => nodesRef.current?.setMatrixAt(i, m.makeTranslation(...p)));
    hubNodes.forEach((p, i) => hubsRef.current?.setMatrixAt(i, m.makeTranslation(...p)));
    if (nodesRef.current) nodesRef.current.instanceMatrix.needsUpdate = true;
    if (hubsRef.current) hubsRef.current.instanceMatrix.needsUpdate = true;
  }, [plainNodes, hubNodes]);

  useEffect(() => () => lineGeometry.dispose(), [lineGeometry]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.07;
    // Gentle parallax toward the pointer.
    const targetX = state.pointer.y * 0.18;
    const targetZ = -state.pointer.x * 0.08;
    g.rotation.x += (targetX - g.rotation.x) * 0.04;
    g.rotation.z += (targetZ - g.rotation.z) * 0.04;
  });

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={BLUE} transparent opacity={0.34} />
      </lineSegments>
      <instancedMesh ref={nodesRef} args={[undefined, undefined, plainNodes.length]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial color="#dce7f5" emissive={BLUE} emissiveIntensity={0.55} roughness={0.35} />
      </instancedMesh>
      <instancedMesh ref={hubsRef} args={[undefined, undefined, hubNodes.length]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial color={ORANGE} emissive={ORANGE} emissiveIntensity={0.45} roughness={0.3} />
      </instancedMesh>
      {/* Faint enclosing structure */}
      <mesh>
        <icosahedronGeometry args={[2.75, 1]} />
        <meshBasicMaterial color="#3b74c0" wireframe transparent opacity={0.07} />
      </mesh>
    </group>
  );
}

type FloaterProps = {
  position: [number, number, number];
  rotation?: [number, number, number];
  speed?: number;
  amplitude?: number;
  children: React.ReactNode;
};

function Floater({ position, rotation = [0, 0, 0], speed = 0.6, amplitude = 0.12, children }: FloaterProps) {
  const ref = useRef<THREE.Group>(null);
  const phase = useMemo(() => position[0] * 1.7 + position[1], [position]);
  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime * speed + phase;
    g.position.y = position[1] + Math.sin(t) * amplitude;
    g.rotation.y = rotation[1] + t * 0.15;
  });
  return (
    <group ref={ref} position={position} rotation={rotation}>
      {children}
    </group>
  );
}

function Floaters() {
  return (
    <>
      {/* Orange orbit ring: the connecting service layer */}
      <Floater position={[0, 0, 0]} rotation={[1.2, 0, 0.35]} speed={0.25} amplitude={0.05}>
        <mesh>
          <torusGeometry args={[2.45, 0.012, 8, 160]} />
          <meshBasicMaterial color={ORANGE} transparent opacity={0.75} />
        </mesh>
      </Floater>
      {/* Floating panels: operations and documentation */}
      <Floater position={[2.55, 1.35, 0.6]} rotation={[0.3, -0.5, 0.15]}>
        <mesh>
          <boxGeometry args={[0.62, 0.42, 0.05]} />
          <meshStandardMaterial color="#143059" metalness={0.35} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[0.46, 0.04]} />
          <meshBasicMaterial color={ORANGE} />
        </mesh>
      </Floater>
      <Floater position={[-2.6, -1.25, 0.9]} rotation={[-0.2, 0.6, -0.1]} speed={0.5}>
        <mesh>
          <octahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#1f5aa6" metalness={0.3} roughness={0.3} flatShading />
        </mesh>
      </Floater>
      <Floater position={[-2.2, 1.6, -0.8]} speed={0.7} amplitude={0.1}>
        <mesh>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshStandardMaterial color="#c9a13b" metalness={0.2} roughness={0.35} />
        </mesh>
      </Floater>
      <Floater position={[2.1, -1.7, -0.4]} speed={0.45}>
        <mesh>
          <icosahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#dce7f5" metalness={0.1} roughness={0.4} flatShading />
        </mesh>
      </Floater>
    </>
  );
}

export default function HeroScene({ active }: { active: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={1.4} />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#c9a13b" />
      <NetworkGraph />
      <Floaters />
    </Canvas>
  );
}
