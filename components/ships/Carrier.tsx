"use client";

import { useRef, Suspense, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface CarrierProps {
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
function VikramadityaGLB({ onSelect, selected, engineFailed }: CarrierProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF('/ships/vikramaditya/vikramaditya.glb?v=2');

  // Compute scale & center from bounding box synchronously using useMemo
  const { scale, centerY } = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z);
    const s = maxDim > 0 ? 30 / maxDim : 1;
    return { scale: s, centerY: center.y };
  }, [scene]);

  // Gentle ocean floating animation
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = -centerY * scale + Math.sin(t * 0.45) * 0.12;
      groupRef.current.rotation.z = Math.sin(t * 0.22) * 0.008;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.003;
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

useGLTF.preload('/ships/vikramaditya/vikramaditya.glb?v=2');

/* ─── Fallback while GLB loads ─────────────────────── */
function LoadingFallback({ onSelect, selected, engineFailed }: CarrierProps) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.position.y = Math.sin(clock.elapsedTime * 0.45) * 0.12;
  });
  const gc = (id: string, base: string) => selColor(id, selected, engineFailed) ?? base;
  return (
    <group ref={ref} position={[0, -0.5, 0]}>
      <mesh onClick={e => { e.stopPropagation(); onSelect('mesh_hull'); }}>
        <boxGeometry args={[36, 2, 4]} />
        <meshStandardMaterial color={gc('mesh_hull', '#a0acb8')} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[38, 0.12, 6]} />
        <meshStandardMaterial color={gc('mesh_flight_deck', '#5c656d')} />
      </mesh>
      <mesh position={[3.5, 3, -4]}>
        <boxGeometry args={[7, 4, 3]} />
        <meshStandardMaterial color={gc('mesh_island', '#b4bec9')} />
      </mesh>
    </group>
  );
}

/* ─── Public export ─────────────────────────────────────────────── */
export function AircraftCarrier(props: CarrierProps) {
  return (
    <Suspense fallback={<LoadingFallback {...props} />}>
      <VikramadityaGLB {...props} />
    </Suspense>
  );
}
