"use client";

import { useRef, Suspense, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface VisakhapatnamProps {
  onSelect: (id: string | null) => void;
  selected: string | null;
  engineFailed?: boolean;
}

function selColor(id: string, s: string | null, ef?: boolean): string | null {
  if (s === id) return '#3b82f6';
  if (id === 'mesh_propulsion' && ef) return '#ef4444';
  return null;
}

/* ─── GLB Model ─────────────────────── */
function VisakhapatnamGLB({ onSelect, selected, engineFailed }: VisakhapatnamProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/ships/visakhapatnam/visakhapatnam.glb');

  // Auto-scale & center from bounding box
  const { scale, centerY } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    // Destroyer: target ~18 units long
    const s = maxDim > 0 ? 18 / maxDim : 1;
    return { scale: s, centerY: center.y };
  }, [scene]);

  // Gentle ocean floating animation
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = -centerY * scale + Math.sin(t * 0.8) * 0.1;
      groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.015;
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

useGLTF.preload('/ships/visakhapatnam/visakhapatnam.glb');

/* ─── Fallback while GLB loads ─────────────────────── */
function LoadingFallback({ onSelect, selected, engineFailed }: VisakhapatnamProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.1;
      ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 0.015;
    }
  });
  const gc = (id: string, base: string) => selColor(id, selected, engineFailed) ?? base;
  return (
    <group ref={ref} position={[0, -0.3, 0]}>
      {/* Simple hull placeholder */}
      <mesh onClick={e => { e.stopPropagation(); onSelect('mesh_hull'); }}>
        <boxGeometry args={[10.5, 1.0, 1.3]} />
        <meshStandardMaterial color={gc('mesh_hull', '#64748b')} metalness={0.8} roughness={0.1} />
      </mesh>
      {/* Bridge placeholder */}
      <mesh position={[1.5, 1.2, 0]} onClick={e => { e.stopPropagation(); onSelect('mesh_bridge'); }}>
        <boxGeometry args={[2.0, 0.8, 0.9]} />
        <meshStandardMaterial color={gc('mesh_bridge', '#475569')} />
      </mesh>
    </group>
  );
}

/* ─── Public export ─────────────────────────────────────────────── */
export function Visakhapatnam(props: VisakhapatnamProps) {
  return (
    <Suspense fallback={<LoadingFallback {...props} />}>
      <VisakhapatnamGLB {...props} />
    </Suspense>
  );
}
