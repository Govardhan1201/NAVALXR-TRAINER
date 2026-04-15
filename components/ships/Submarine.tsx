"use client";

import { useRef, Suspense, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface SubmarineProps {
  onSelect: (id: string | null) => void;
  selected: string | null;
  engineFailed?: boolean;
}

function mc(id: string, base: string, selected: string | null, failed?: boolean) {
  if (selected === id) return '#2563eb';
  if (id === 'mesh_propulsion' && failed) return '#dc2626';
  return base;
}

/* ─── GLB Model ─────────────────────── */
function ArihantGLB({ onSelect, selected, engineFailed }: SubmarineProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/ships/arihant/arihant.glb');

  // Compute scale & center from bounding box synchronously using useMemo
  const { scale, centerY } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    // Submarine size: Scale to ~18 units length
    const s = maxDim > 0 ? 18 / maxDim : 1;
    return { scale: s, centerY: center.y };
  }, [scene]);

  // Gentle underwater floating animation
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = -centerY * scale + Math.sin(t * 0.35) * 0.15;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.01;
    }
  });

  const over = () => { document.body.style.cursor = 'pointer'; };
  const out  = () => { document.body.style.cursor = 'auto'; };

  const getComponentId = (name: string): string => {
    return name;
  };

  return (
    <group
      ref={groupRef}
      scale={[scale, scale, scale]}
      onClick={(e) => {
        e.stopPropagation();
        const obj = e.object as THREE.Object3D;
        onSelect(getComponentId(obj.name));
      }}
      onPointerOver={(e) => { e.stopPropagation(); over(); }}
      onPointerOut={(e)  => { e.stopPropagation(); out(); }}
    >
      <primitive object={scene} dispose={null} />
    </group>
  );
}

useGLTF.preload('/ships/arihant/arihant.glb');

/* ─── Fallback while GLB loads ─────────────────────── */
function LoadingFallback({ onSelect, selected, engineFailed }: SubmarineProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.35) * 0.15;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.01;
  });
  const gc = (id: string, base: string) => mc(id, base, selected, engineFailed);
  
  return (
    <group ref={ref} position={[0, 0, 0]}>
      {/* ── Main Pressure Hull (cylinder) ── */}
      <mesh rotation={[0, 0, Math.PI / 2]} onClick={(e) => { e.stopPropagation(); onSelect('mesh_hull'); }}>
        <cylinderGeometry args={[0.65, 0.65, 9.5, 32]} />
        <meshStandardMaterial color={gc('mesh_hull', '#334155')} metalness={0.5} roughness={0.4} />
      </mesh>
      
      {/* Bow cap */}
      <mesh position={[4.9, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.65, 1.5, 32]} />
        <meshStandardMaterial color={gc('mesh_bow', '#0f172a')} />
      </mesh>
      
      {/* ── Conning Tower / Sail ── */}
      <mesh position={[0.6, 0.85, 0]}>
        <boxGeometry args={[1.6, 0.9, 0.55]} />
        <meshStandardMaterial color={gc('mesh_sail', '#334155')} />
      </mesh>
    </group>
  );
}

/* ─── Public export ─────────────────────────────────────────────── */
export function Submarine(props: SubmarineProps) {
  return (
    <Suspense fallback={<LoadingFallback {...props} />}>
      <ArihantGLB {...props} />
    </Suspense>
  );
}
