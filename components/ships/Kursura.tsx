"use client";

import { useRef, Suspense, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface KursuraProps {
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
function KursuraGLB({ onSelect, selected, engineFailed }: KursuraProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/ships/kursura/kursura.glb');

  // Auto-scale & center from bounding box
  const { scale, centerY } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    // Submarine: target ~16 units long
    const s = maxDim > 0 ? 16 / maxDim : 1;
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

useGLTF.preload('/ships/kursura/kursura.glb');

/* ─── Fallback while GLB loads ─────────────────────── */
function LoadingFallback({ onSelect, selected, engineFailed }: KursuraProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.position.y = Math.sin(clock.elapsedTime * 0.35) * 0.15;
      ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.01;
    }
  });
  const gc = (id: string, base: string) => selColor(id, selected, engineFailed) ?? base;
  return (
    <group ref={ref} position={[0, 0, 0]}>
      {/* Cylindrical hull fallback */}
      <mesh rotation={[0, 0, Math.PI / 2]} onClick={e => { e.stopPropagation(); onSelect('mesh_hull'); }}>
        <cylinderGeometry args={[0.55, 0.55, 10.5, 32]} />
        <meshStandardMaterial color={gc('mesh_hull', '#1e293b')} metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Conning tower */}
      <mesh position={[1.5, 0.9, 0]} onClick={e => { e.stopPropagation(); onSelect('mesh_sail'); }}>
        <boxGeometry args={[2.5, 0.8, 0.4]} />
        <meshStandardMaterial color={gc('mesh_sail', '#0f172a')} />
      </mesh>
    </group>
  );
}

/* ─── Public export ─────────────────────────────────────────────── */
export function Kursura(props: KursuraProps) {
  return (
    <Suspense fallback={<LoadingFallback {...props} />}>
      <KursuraGLB {...props} />
    </Suspense>
  );
}
