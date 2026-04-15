"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ShipProps {
  onSelect: (id: string | null) => void;
  selected: string | null;
  engineFailed?: boolean;
}

function mc(id: string, base: string, selected: string | null, failed?: boolean) {
  if (selected === id) return '#2563eb';
  if (id === 'mesh_propulsion' && failed) return '#dc2626';
  return base;
}

export function Kalvari({ onSelect, selected, engineFailed }: ShipProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.4) * 0.12;
    ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.25) * 0.015;
  });

  const over = () => { document.body.style.cursor = 'pointer'; };
  const out =  () => { document.body.style.cursor = 'auto'; };

  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      {/* ── Teardrop Hydrodynamic Hull ── */}
      {/* Main body */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => { e.stopPropagation(); onSelect('mesh_hull'); }}
        onPointerOver={over} onPointerOut={out}
      >
        {/* Slightly squashed sphere mimicking an elongated teardrop */}
        <cylinderGeometry args={[0.65, 0.65, 7.5, 32]} />
        <meshStandardMaterial color={mc('mesh_hull', '#0f172a', selected, engineFailed)} metalness={0.5} roughness={0.4} />
      </mesh>

      {/* ── Bow Planes & Sonar ── */}
      <group
        position={[3.75, 0, 0]}
        onClick={(e) => { e.stopPropagation(); onSelect('mesh_bow'); }}
        onPointerOver={over} onPointerOut={out}
      >
        {/* Rounded teardrop bow */}
        <mesh rotation={[0, 0, -Math.PI / 2]}>
          <sphereGeometry args={[0.65, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={mc('mesh_bow', '#0f172a', selected, engineFailed)} />
        </mesh>
        
        {/* Bow planes (distinct feature of Scorpene) */}
        <mesh position={[-0.5, 0.2, 0]}>
          <boxGeometry args={[1.0, 0.05, 2.2]} />
          <meshStandardMaterial color={mc('mesh_bow', '#1e293b', selected, engineFailed)} />
        </mesh>
      </group>

      {/* ── Sloped Sail ── */}
      <group
        position={[1.5, 0.85, 0]}
        onClick={(e) => { e.stopPropagation(); onSelect('mesh_sail'); }}
        onPointerOver={over} onPointerOut={out}
      >
        {/* Sail base streamlined */}
        <mesh rotation={[0, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.5, 1.2, 16]} />
          <meshStandardMaterial color={mc('mesh_sail', '#1e293b', selected, engineFailed)} />
        </mesh>
        <mesh position={[0.2, -0.25, 0]}>
          <boxGeometry args={[1.5, 0.6, 0.6]} />
          <meshStandardMaterial color={mc('mesh_sail', '#1e293b', selected, engineFailed)} />
        </mesh>
        
        {/* Masts hidden normally, showing slightly */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[0.4, 0.4, 0.2]} />
          <meshStandardMaterial color={mc('mesh_sail', '#0f172a', selected, engineFailed)} />
        </mesh>
        <mesh position={[-0.1, 1.1, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
          <meshStandardMaterial color={mc('mesh_sail', '#94a3b8', selected, engineFailed)} />
        </mesh>
      </group>

      {/* ── Aft Section & AIP-Ready Propulsion ── */}
      <group
        position={[-3.75, 0, 0]}
        onClick={(e) => { e.stopPropagation(); onSelect('mesh_propulsion'); }}
        onPointerOver={over} onPointerOut={out}
      >
        {/* Tapered stern */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <coneGeometry args={[0.65, 2.5, 32]} />
          <meshStandardMaterial color={mc('mesh_propulsion', '#0f172a', selected, engineFailed)} />
        </mesh>

        {/* X-rudder or cross rudder (Scorpene has traditional + cross) */}
        <mesh position={[-0.8, 0, 0]}>
          <boxGeometry args={[0.5, 1.6, 0.05]} />
          <meshStandardMaterial color={mc('mesh_propulsion', '#1e293b', selected, engineFailed)} />
        </mesh>
        <mesh position={[-0.8, 0, 0]}>
          <boxGeometry args={[0.5, 0.05, 1.6]} />
          <meshStandardMaterial color={mc('mesh_propulsion', '#1e293b', selected, engineFailed)} />
        </mesh>

        {/* Single large skewed propeller */}
        <mesh position={[-1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.1, 7]} />
          <meshStandardMaterial color={mc('mesh_propulsion', '#94a3b8', selected, engineFailed)} wireframe />
        </mesh>
      </group>
    </group>
  );
}
