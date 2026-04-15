"use client";

import { useEffect, useState } from 'react';

interface ARButtonProps {
  onEnterAR: () => void;
}

export default function ARButton({ onEnterAR }: ARButtonProps) {
  const [arSupported, setArSupported] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if the browser supports immersive-ar WebXR sessions
    if (typeof navigator !== 'undefined' && navigator.xr) {
      navigator.xr.isSessionSupported('immersive-ar')
        .then((supported) => setArSupported(supported))
        .catch(() => setArSupported(false));
    } else {
      setArSupported(false);
    }
  }, []);

  // Only render on devices that explicitly support WebXR AR
  if (!arSupported) return null;

  return (
    <button
      onClick={onEnterAR}
      className="flex items-center gap-2.5 px-6 py-4 rounded-2xl font-black text-[10px] tracking-[0.2em] uppercase transition-all active:scale-[0.97] shadow-lg select-none"
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #1e40af 100%)',
        color: '#a5f3fc',
        border: '1px solid rgba(96, 165, 250, 0.3)',
        boxShadow: '0 8px 32px rgba(59, 130, 246, 0.25), inset 0 1px 0 rgba(165, 243, 252, 0.1)',
      }}
      title="View this ship in Augmented Reality on your mobile device"
    >
      {/* AR icon */}
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ flexShrink: 0 }}
      >
        {/* Box/cube representing AR overlay */}
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
      <span>View in AR</span>
      {/* Subtle animated pulse to draw attention */}
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#22d3ee',
          boxShadow: '0 0 8px #22d3ee',
          animation: 'ar-ping 2s ease-in-out infinite',
          flexShrink: 0,
        }}
      />
      <style>{`
        @keyframes ar-ping {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.4); }
        }
      `}</style>
    </button>
  );
}
