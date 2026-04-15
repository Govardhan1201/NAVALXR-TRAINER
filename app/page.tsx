"use client";

import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SHIPS } from '@/lib/ships';

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isManualScrolling, setIsManualScrolling] = useState(false);
  
  // Tactical Cursor Tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  // Auto-scroll loop
  useEffect(() => {
    let animationId: number;
    const scroll = () => {
      if (scrollRef.current && !isHovered && !isManualScrolling) {
        scrollRef.current.scrollLeft += 0.8; // scroll speed
        
        // Loop back to start when halfway through the duplicated list
        if (scrollRef.current.scrollLeft >= scrollRef.current.scrollWidth / 2) {
          scrollRef.current.scrollLeft -= scrollRef.current.scrollWidth / 2;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };
    animationId = requestAnimationFrame(scroll);
    
    return () => cancelAnimationFrame(animationId);
  }, [isHovered, isManualScrolling]);

  // Handle clicking left/right navigation buttons
  const scrollTrack = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    setIsManualScrolling(true);
    
    // Shift left or right by the width of approximately one card
    const amount = direction === 'left' ? -352 : 352;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    
    // Resume auto-scroll after smooth transition completes
    setTimeout(() => {
      setIsManualScrolling(false);
    }, 600);
  };

  return (
    <main 
      onMouseMove={handleMouseMove}
      className="min-h-screen relative overflow-hidden bg-slate-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-100 font-sans cursor-crosshair"
    >
      {/* Dynamic Sonar / Cursor Tracking Glow */}
      <div 
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(6, 182, 212, 0.08), transparent 40%)`
        }}
      />

      {/* Tactical Background Elements */}
      <div className="absolute inset-0 grid-bg-dark opacity-30 pointer-events-none z-0" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-blue-900/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Back to Home Navigation */}
      <div className="absolute top-6 left-6 md:top-10 md:left-10 z-50 animate-in fade-in slide-in-from-left-8 duration-700">
        <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-all px-4 py-2 rounded-xl bg-slate-900/50 hover:bg-cyan-950/40 border border-slate-800 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] group backdrop-blur-md">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" strokeWidth={2.5} />
          <span className="font-mono font-black text-[10px] tracking-[0.2em] uppercase">Return to Base</span>
        </Link>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-16 md:py-24 relative z-10 space-y-16">
        <header className="space-y-6 text-center animate-in fade-in slide-in-from-top-8 duration-1000">
          <div className="inline-block px-4 py-1.5 mb-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 text-cyan-400 text-[10px] font-black tracking-[0.2em] uppercase shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            Command Portal Active
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white drop-shadow-md">
            Indian Naval <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Fleet</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Advanced 3D structural analysis and tactical diagnostic platform for India's strategic maritime assets.
          </p>
        </header>

        {/* ── Marquee Ship Cards ─────────────────────────────── */}
        <section className="marquee-wrapper relative w-full py-4 text-slate-100">
          {/* Left fade mask with < visual navigation indicator */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 z-50 bg-gradient-to-r from-slate-950 border-transparent flex items-center justify-start pl-2">
            <div 
              onClick={() => scrollTrack('left')}
              className="p-4 cursor-pointer pointer-events-auto group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900/80 backdrop-blur border border-slate-700 shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </div>
            </div>
          </div>
          
          {/* Right fade mask with > visual navigation indicator */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 z-50 bg-gradient-to-l from-slate-950 border-transparent flex items-center justify-end pr-2">
            <div 
              onClick={() => scrollTrack('right')}
              className="p-4 cursor-pointer pointer-events-auto group"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900/80 backdrop-blur border border-slate-700 shadow-[0_0_20px_rgba(0,0,0,0.5)] flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:scale-110 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </div>
            </div>
          </div>

          {/* Track — JS-controlled scroller with hidden scrollbar */}
          <div 
            ref={scrollRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="flex gap-8 px-4 overflow-x-auto hide-scrollbar w-full"
          >
            {[...SHIPS, ...SHIPS].map((ship, idx) => (
              <Link
                href={`/ship/${ship.id}`}
                key={`${ship.id}-${idx}`}
                className="group relative flex flex-col p-[2px] rounded-3xl bg-slate-800 border border-slate-700/50 shadow-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.2)] transition-all duration-500 hover:-translate-y-2 overflow-hidden flex-shrink-0 w-[320px]"
              >
                {/* Glowing border effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/0 to-cyan-500/0 group-hover:from-cyan-500/20 group-hover:to-blue-600/20 transition-all duration-500 z-0" />
                
                {/* Card Inner */}
                <div className="bg-slate-900/90 backdrop-blur-md rounded-[1.4rem] p-7 flex flex-col h-full space-y-6 relative z-10">

                  {/* Visual Header */}
                  <div className="h-52 w-full bg-slate-950/80 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800/80 relative group-hover:border-cyan-500/50 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/0 via-transparent to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none" />
                    
                    {/* HUD scanning line animation */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyan-400/50 shadow-[0_0_8px_rgba(6,182,212,0.8)] opacity-0 group-hover:animate-hud-scan z-20 pointer-events-none" />

                    {ship.profileImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={ship.profileImage}
                        alt={`${ship.name} profile`}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                      />
                    ) : (
                      <>
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.1] group-hover:opacity-[0.3] transition-opacity">
                          <div className="w-40 h-40 border-[1.5px] border-cyan-700/50 rounded-full animate-pulse-subtle" />
                          <div className="absolute w-24 h-24 border border-cyan-600/30 rounded-full" />
                          <div className="absolute w-2 h-2 bg-cyan-500 rounded-full shadow-[0_0_10px_cyan]" />
                        </div>
                        <span className="text-cyan-600/60 font-mono font-black text-[10px] uppercase tracking-[0.3em] relative z-10">No Visual Data</span>
                      </>
                    )}
                    {ship.profileImage && (
                      <div className="absolute bottom-3 left-3 z-20 px-2.5 py-1 rounded-sm bg-slate-950/80 backdrop-blur-md border border-slate-700/50 text-cyan-300 text-[9px] font-mono uppercase tracking-[0.2em] shadow-[0_0_10px_rgba(0,0,0,0.8)]">
                        {ship.name}
                      </div>
                    )}
                  </div>

                  <div className="flex-grow space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors drop-shadow-sm">
                        {ship.name}
                      </h3>
                      <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse" />
                    </div>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-600/80">{ship.displayType}</p>
                    <p className="text-[14px] text-slate-400 leading-relaxed opacity-80 group-hover:opacity-100 transition-all font-light">{ship.short}</p>
                  </div>

                  <div className="pt-6 mt-auto border-t border-slate-800/50 flex justify-between items-center text-sm font-black text-slate-600 group-hover:text-cyan-400 transition-all">
                    <span className="uppercase font-mono tracking-[0.2em] text-[10px]">Initialize Target</span>
                    <div className="w-9 h-9 rounded-full bg-slate-800/50 border border-slate-700 group-hover:border-cyan-500/50 group-hover:bg-cyan-950 flex items-center justify-center transition-all duration-300 shadow-sm">
                      <span className="text-xl group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Footer Decoration */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between items-center opacity-30 pointer-events-none">
         <div className="text-[10px] font-mono tracking-widest text-cyan-500/50 uppercase">Secured Link // Encrypted</div>
         <div className="text-[10px] font-mono tracking-widest text-cyan-500/50 uppercase">Grid: Operational</div>
      </div>
    </main>
  );
}
