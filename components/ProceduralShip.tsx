"use client";

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface ProceduralShipProps {
  onSelectComponent: (id: string | null) => void;
  selectedComponent: string | null;
  simulationState?: {
    engineFailed?: boolean;
    radarCritical?: boolean;
  };
}

export function ProceduralShip({ onSelectComponent, selectedComponent, simulationState }: ProceduralShipProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Slight floating animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
  });

  const handlePointerOver = () => {
    document.body.style.cursor = 'pointer';
  };
  const handlePointerOut = () => {
    document.body.style.cursor = 'auto';
  };

  const getMaterialColor = (id: string, baseColor: string) => {
    if (selectedComponent === id) return "#3b82f6"; // Tailwind blue-500
    
    // Simulation state overrides
    if (id === 'mesh_engine' && simulationState?.engineFailed) return "#ef4444"; // red-500
    
    return baseColor;
  };

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Hull & Deck */}
      <Box
        args={[8, 1, 2]}
        position={[0, 0, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_hull'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_hull', '#475569')} />
      </Box>
      
      {/* Deck Extension (Bow) */}
      <Box
        args={[2, 1, 1.5]}
        position={[4, 0, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_hull'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_hull', '#475569')} />
      </Box>

      {/* Command Bridge */}
      <Box
        args={[1.5, 1.5, 1.2]}
        position={[1, 1.25, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_bridge'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_bridge', '#64748b')} />
      </Box>

      {/* Bridge Top Layer */}
      <Box
        args={[1, 0.5, 0.8]}
        position={[1, 2.25, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_bridge'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_bridge', '#64748b')} />
      </Box>

      {/* Radar Array */}
      <Cylinder
        args={[0.1, 0.1, 1.5, 8]}
        position={[1.5, 3, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_radar'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_radar', '#94a3b8')} />
      </Cylinder>
      <Sphere
        args={[0.3, 16, 16]}
        position={[1.5, 3.8, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_radar'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_radar', '#cbd5e1')} />
      </Sphere>

      {/* Engine Exhaust/Chimney */}
      <Cylinder
        args={[0.3, 0.4, 1.5, 16]}
        position={[-1.5, 1.25, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_engine'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_engine', '#334155')} />
      </Cylinder>

      {/* Primary Weapon / Gun */}
      <Box
        args={[0.8, 0.4, 0.8]}
        position={[3.5, 0.7, 0]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_weapon'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_weapon', '#475569')} />
      </Box>
      <Cylinder
        args={[0.05, 0.05, 1.5, 8]}
        position={[4.2, 0.8, 0]}
        rotation={[0, 0, Math.PI / 2]}
        onClick={(e) => { e.stopPropagation(); onSelectComponent('mesh_weapon'); }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshStandardMaterial color={getMaterialColor('mesh_weapon', '#94a3b8')} />
      </Cylinder>
    </group>
  );
}
