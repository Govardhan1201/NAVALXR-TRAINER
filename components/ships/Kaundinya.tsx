"use client";

import { useRef, Suspense, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface KaundinyaProps {
  onSelect: (id: string | null) => void;
  selected: string | null;
  engineFailed?: boolean;
}

function selColor(id: string, s: string | null): string | null {
  if (s === id) return '#3b82f6';
  return null;
}

/* ─── GLB Model ─────────────────────── */
function KaundinyaGLB({ onSelect, selected, engineFailed }: KaundinyaProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/ships/kaundinya/kaundinya.glb');

  // Auto-scale & center from bounding box
  const { scale, centerY } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    // Ancient sailing ship: target ~16 units
    const s = maxDim > 0 ? 16 / maxDim : 1;
    return { scale: s, centerY: center.y };
  }, [scene]);

  // Ancient sailing ships rock more noticeably in open-ocean swells
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = -centerY * scale + Math.sin(t * 1.5) * 0.15;
      groupRef.current.rotation.z = Math.sin(t * 1.2) * 0.04;
      groupRef.current.rotation.x = Math.sin(t * 1.0) * 0.02;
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

useGLTF.preload('/ships/kaundinya/kaundinya.glb');

/* ─── Fallback while GLB loads ─────────────────────── */
function LoadingFallback({ onSelect, selected }: KaundinyaProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(clock.elapsedTime * 1.5) * 0.15;
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 1.2) * 0.04;
    }
  });
  const gc = (id: string, base: string) => selColor(id, selected) ?? base;
  return (
    <group ref={ref} position={[0, -0.5, 0]}>
      {/* Hull placeholder */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        onClick={e => { e.stopPropagation(); onSelect('mesh_hull'); }}
      >
        <cylinderGeometry args={[1.5, 0.8, 6.0, 16]} />
        <meshStandardMaterial color={gc('mesh_hull', '#5c3a21')} roughness={0.9} />
      </mesh>
      {/* Mast placeholder */}
      <mesh
        position={[0.5, 3.5, 0]}
        onClick={e => { e.stopPropagation(); onSelect('mesh_mast'); }}
      >
        <cylinderGeometry args={[0.08, 0.12, 4.5, 8]} />
        <meshStandardMaterial color={gc('mesh_mast', '#3e2723')} roughness={0.8} />
      </mesh>
    </group>
  );
}

/* ─── Public export ─────────────────────────────────────────────── */
export function Kaundinya(props: KaundinyaProps) {
  return (
    <Suspense fallback={<LoadingFallback {...props} />}>
      <KaundinyaGLB {...props} />
    </Suspense>
  );
}
