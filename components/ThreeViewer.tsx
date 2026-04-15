"use client";

import { useRef, useState, useEffect, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, PerspectiveCamera, Stars } from '@react-three/drei';
import { XR, createXRStore, useXR, useXRHitTest } from '@react-three/xr';
import * as THREE from 'three';
import { ShipType } from '@/lib/ships';
import { AircraftCarrier } from './ships/Carrier';
import { Destroyer } from './ships/Destroyer';
import { Submarine } from './ships/Submarine';
import { Visakhapatnam } from './ships/Visakhapatnam';
import { Kalvari } from './ships/Kalvari';
import { Kursura } from './ships/Kursura';
import { Kaundinya } from './ships/Kaundinya';

interface ThreeViewerProps {
  shipId: string;
  shipType: ShipType;
  onSelectComponent: (id: string | null) => void;
  selectedComponent: string | null;
  simulationState?: {
    engineFailed?: boolean;
  };
}

// Single XR store — created once, shared across all ship pages
export const xrStore = createXRStore();

function ShipModel({ shipId, shipType, onSelect, selected, engineFailed }: {
  shipId: string;
  shipType: ShipType;
  onSelect: (id: string | null) => void;
  selected: string | null;
  engineFailed?: boolean;
}) {
  if (shipId === 'INS_Visakhapatnam') return <Visakhapatnam onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
  if (shipId === 'INS_Kalvari') return <Kalvari onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
  if (shipId === 'INS_Kursura') return <Kursura onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
  if (shipId === 'INSV_Kaundinya') return <Kaundinya onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
  if (shipId === 'INS_Kolkata') return <Destroyer onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;

  switch (shipType) {
    case 'carrier':
      return <AircraftCarrier onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
    case 'destroyer':
      return <Destroyer onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
    case 'submarine':
      return <Submarine onSelect={onSelect} selected={selected} engineFailed={engineFailed} />;
  }
}

/** Camera distance by ship type */
const cameraByType: Record<ShipType, [number, number, number]> = {
  carrier:    [16, 8, 18],
  destroyer:  [10, 5, 14],
  submarine:  [8,  3, 12],
};

// ──────────────────────────────────────────────────
// AR-aware inner scene — must render INSIDE <Canvas>
// ──────────────────────────────────────────────────
import { XRDomOverlay } from '@react-three/xr';

function ARScene({
  shipId, shipType, onSelect, selected, engineFailed, camPos, onModeChange,
}: {
  shipId: string;
  shipType: ShipType;
  onSelect: (id: string | null) => void;
  selected: string | null;
  engineFailed?: boolean;
  camPos: [number, number, number];
  onModeChange: (mode: 'tracking' | 'placed' | 'moving') => void;
}) {
  const session = useXR((s) => s.session);
  const isAR = session != null;

  const shipGroupRef = useRef<THREE.Group>(null);
  const matHelper = useRef(new THREE.Matrix4());

  // AR interaction state
  const [arMode, setArMode] = useState<'tracking' | 'placed' | 'moving'>('tracking');
  const arModeRef = useRef<'tracking' | 'placed' | 'moving'>('tracking');

  // Ship scale
  const [arScale, setArScale] = useState(0.15);
  const arScaleRef = useRef(0.15);

  // Pinch-to-zoom tracking
  const pinchStartDistRef = useRef<number | null>(null);

  // Sync mode changes
  useEffect(() => { onModeChange(arMode); }, [arMode, onModeChange]);

  // Touch gesture handlers for mobile DOM overlay
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (arModeRef.current !== 'placed' || e.touches.length < 2) return;
    
    const t1 = e.touches[0];
    const t2 = e.touches[1];
    const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
    
    if (pinchStartDistRef.current !== null) {
      const delta = dist - pinchStartDistRef.current;
      // Adjust sensitivity 
      if (Math.abs(delta) > 5) {
        let newScale = arScaleRef.current + (delta * 0.001);
        newScale = Math.max(0.05, Math.min(newScale, 1.0)); // restrict scale between 5% and 100%
        
        arScaleRef.current = newScale;
        if (shipGroupRef.current) shipGroupRef.current.scale.setScalar(newScale);
        
        pinchStartDistRef.current = dist;
      }
    } else {
      pinchStartDistRef.current = dist;
    }
  };

  const handleTouchEnd = () => {
    pinchStartDistRef.current = null;
    setArScale(arScaleRef.current);
  };

  // We handle layout/tap logic heavily here so users can tap anywhere on the screen
  const handleOverlayClick = () => {
    if (arModeRef.current === 'tracking') {
      arModeRef.current = 'placed';
      setArMode('placed');
      onModeChange('placed');
    } else if (arModeRef.current === 'placed') {
      arModeRef.current = 'moving';
      setArMode('moving');
      onModeChange('moving');
    } else if (arModeRef.current === 'moving') {
      arModeRef.current = 'placed';
      setArMode('placed');
      onModeChange('placed');
    }
  };

  // Hit test continuous update when NOT locked
  useXRHitTest(
    (results, getWorldMatrix) => {
      if (!isAR || results.length === 0 || !shipGroupRef.current) return;
      if (arModeRef.current === 'placed') return; // locked — don't move
      getWorldMatrix(matHelper.current, results[0]);
      matHelper.current.decompose(
        shipGroupRef.current.position,
        shipGroupRef.current.quaternion,
        new THREE.Vector3(),
      );
    },
    'viewer',
  );

  return (
    <>
      <PerspectiveCamera makeDefault position={camPos} fov={45} />

      {/* Lighting */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 12, 6]} intensity={1.2} castShadow color="#ffffff" />
      <directionalLight position={[-8, 4, -6]} intensity={0.4} color="#dbeafe" />
      <pointLight position={[0, -5, 0]} intensity={0.2} color="#ffffff" />

      {/* Stars only in 3D mode */}
      {!isAR && <Stars radius={100} depth={50} count={200} factor={2} fade speed={0.2} />}

      {/* Ship — AR scale driven by arScale state */}
      <group ref={shipGroupRef} scale={isAR ? arScale : 1}>
        <ShipModel
          shipId={shipId}
          shipType={shipType}
          onSelect={onSelect}
          selected={selected}
          engineFailed={engineFailed}
        />
      </group>

      {/* Shadow only in 3D mode */}
      {!isAR && (
        <ContactShadows
          resolution={1024}
          scale={shipType === 'carrier' ? 30 : 18}
          blur={2.5}
          opacity={0.15}
          far={8}
          color="#1e293b"
        />
      )}

      {/* Orbit controls — disabled in AR */}
      {!isAR && (
        <OrbitControls
          enablePan
          enableZoom
          enableRotate
          autoRotate={!selected}
          autoRotateSpeed={0.4}
          minDistance={4}
          maxDistance={shipType === 'carrier' ? 40 : 28}
        />
      )}

      <Environment preset="city" />

      {/* DOM OVERLAY FOR AR GESTURES & HUD */}
      {isAR && (
        <XRDomOverlay>
          <div 
            style={{ position: 'absolute', inset: 0, touchAction: 'none' }}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={handleOverlayClick}
          >
            <ARStatusHUD mode={arMode} />
          </div>
        </XRDomOverlay>
      )}
    </>
  );
}

// ──────────────────────────────────────────────────
// AR Status HUD — shown as a DOM overlay in AR mode
// ──────────────────────────────────────────────────
function ARStatusHUD({ mode }: { mode: 'tracking' | 'placed' | 'moving' | null }) {
  if (!mode) return null;

  const configs = {
    tracking: {
      icon: '🎯',
      label: 'TRACKING SURFACE',
      sub: 'Tap screen to place the ship',
      color: '#22d3ee',
      bg: 'rgba(6,182,212,0.15)',
      border: 'rgba(6,182,212,0.4)',
    },
    placed: {
      icon: '📌',
      label: 'SHIP PLACED',
      sub: 'Tap to move · Pinch to scale',
      color: '#34d399',
      bg: 'rgba(52,211,153,0.15)',
      border: 'rgba(52,211,153,0.4)',
    },
    moving: {
      icon: '✋',
      label: 'MOVE MODE',
      sub: 'Move phone to reposition · Tap to lock',
      color: '#fbbf24',
      bg: 'rgba(251,191,36,0.15)',
      border: 'rgba(251,191,36,0.4)',
    },
  };

  const c = configs[mode];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 20px',
        borderRadius: 50,
        background: c.bg,
        border: `1px solid ${c.border}`,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        color: c.color,
        fontFamily: 'monospace',
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        boxShadow: `0 4px 24px ${c.border}`,
      }}
    >
      <span style={{ fontSize: 18 }}>{c.icon}</span>
      <div>
        <div style={{ fontSize: 11 }}>{c.label}</div>
        <div style={{ fontSize: 9, opacity: 0.7, fontWeight: 400, letterSpacing: '0.05em', marginTop: 2 }}>{c.sub}</div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────
// Main exported component
// ──────────────────────────────────────────────────
export default function ThreeViewer({
  shipId,
  shipType,
  onSelectComponent,
  selectedComponent,
  simulationState,
}: ThreeViewerProps) {
  const camPos = cameraByType[shipType];
  const [arMode, setArMode] = useState<'tracking' | 'placed' | 'moving' | null>(null);

  // Track if we're in XR from outside the canvas using xrStore state
  const [isInAR, setIsInAR] = useState(false);
  useEffect(() => {
    const unsub = xrStore.subscribe((state) => {
      setIsInAR(state.session != null);
      if (state.session == null) setArMode(null);
      else if (arMode == null) setArMode('tracking');
    });
    return unsub;
  }, [arMode]);

  const handleModeChange = useCallback((mode: 'tracking' | 'placed' | 'moving') => {
    setArMode(mode);
  }, []);

  return (
    <div className="w-full h-full relative bg-white">
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <Canvas
        gl={{ antialias: true }}
        shadows
        onClick={(e) => {
          if (e.target === e.currentTarget) onSelectComponent(null);
        }}
      >
        <XR store={xrStore}>
          <ARScene
            shipId={shipId}
            shipType={shipType}
            onSelect={onSelectComponent}
            selected={selectedComponent}
            engineFailed={simulationState?.engineFailed}
            camPos={camPos}
            onModeChange={handleModeChange}
          />
        </XR>
      </Canvas>

      {/* AR status HUD is now rendered inside Canvas via XRDomOverlay */}

      {/* Pinch-to-zoom hint when NOT in AR (mobile touch) */}
      {!isInAR && (
        <div className="absolute top-4 left-4 z-20 pointer-events-none select-none">
          <p className="text-blue-500 font-mono text-[10px] tracking-[0.2em] uppercase opacity-60">
            SYS: ACTIVE · RENDER: DAYLIGHT
          </p>
        </div>
      )}
    </div>
  );
}
