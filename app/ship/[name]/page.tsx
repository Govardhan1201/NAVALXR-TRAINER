"use client";

import { use, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowDown } from 'lucide-react';
import { getShipById } from '@/lib/ships';
import { getShipDetails } from '@/lib/shipDetails';

interface Props {
  params: Promise<{ name: string }>;
}

export default function ShipDetailsPage({ params }: Props) {
  const { name } = use(params);
  const ship = getShipById(name);
  const details = getShipDetails(name);

  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection Observer for section activation
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sectionRefs.current.forEach((ref, i) => {
      if (!ref) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(i); },
        { threshold: 0.4 }
      );
      obs.observe(ref);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [details]);

  if (!ship || !details) return notFound();

  const heroParallax = scrollY * 0.35;

  return (
    <div className="bg-[#080c10] text-white min-h-screen font-sans overflow-x-hidden">

      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;700&display=swap');

        .details-body { font-family: 'Inter', sans-serif; }

        /* Section reveal */
        .reveal-section { opacity: 0; transform: translateY(60px); transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1); }
        .reveal-section.is-visible { opacity: 1; transform: translateY(0); }

        /* Image parallax host */
        .img-parallax-host { transform-style: preserve-3d; }

        /* Stat counter bar */
        @keyframes bar-fill { from { width: 0%; } to { width: 100%; } }
        .stat-bar { animation: bar-fill 1.5s cubic-bezier(0.16,1,0.3,1) forwards; }

        /* Horizontal marquee text */
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-track { display: flex; white-space: nowrap; animation: marquee 18s linear infinite; }

        /* Thin separator line */
        .separator { height: 1px; background: linear-gradient(90deg, transparent, rgba(6,182,212,0.4), transparent); }

        /* Scroll indicator */
        @keyframes bounce-y { 0%,100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
        .bounce-y { animation: bounce-y 1.8s ease-in-out infinite; }

        /* Number reveal */
        .section-number { font-family: 'Space Grotesk', sans-serif; font-variant-numeric: tabular-nums; }

        .grid-overlay { background-image: linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px); background-size: 60px 60px; }
      `}</style>

      {/* ── BACK NAVIGATION ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-gradient-to-b from-[#080c10] to-transparent">
        <Link
          href={`/ship/${name}`}
          className="flex items-center gap-2.5 text-slate-400 hover:text-cyan-400 transition-all group text-sm font-medium"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="tracking-wider uppercase text-[11px] font-bold">Back to 3D Model</span>
        </Link>
        <div className="text-[11px] font-mono tracking-[0.2em] text-slate-600 uppercase">{ship.name} // Deep Dive</div>
        <div className="text-[11px] font-mono tracking-[0.2em] text-slate-600 uppercase">
          {String(activeSection + 1).padStart(2, '0')} / {String(details.sections.length).padStart(2, '0')}
        </div>
      </nav>

      {/* ── HERO ── */}
      <header className="relative h-screen flex flex-col justify-end overflow-hidden">
        {/* Background image with parallax */}
        <div
          className="absolute inset-0 grid-overlay"
          style={{ transform: `translateY(${heroParallax}px)` }}
        />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${details.sections[0]?.image}')`,
            transform: `translateY(${heroParallax * 0.5}px) scale(1.1)`,
            opacity: 0.25,
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#080c10]/80 via-transparent to-[#080c10]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080c10]/70 via-transparent to-transparent" />

        {/* Hero text */}
        <div className="relative z-10 px-10 md:px-20 pb-24 max-w-5xl">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-12 bg-cyan-500" />
            <span className="text-cyan-400 text-[11px] font-black tracking-[0.3em] uppercase">{ship.displayType}</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter mb-8 text-white">
            {details.heroTagline}
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-2xl leading-relaxed font-light">
            {details.heroDescription}
          </p>
          {/* Stats strip */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
            {[
              { label: 'Commissioned', value: ship.commissioned.toString() },
              { label: 'Displacement', value: ship.displacement },
              { label: 'Length', value: ship.length },
              { label: 'Top Speed', value: ship.speed },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-[10px] text-slate-500 uppercase tracking-[0.2em] font-bold mb-1">{s.label}</div>
                <div className="text-white text-sm font-bold">{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 bounce-y">
          <ArrowDown size={18} />
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        </div>
      </header>

      {/* ── MARQUEE DIVIDER ── */}
      <div className="py-6 bg-cyan-950/20 border-y border-cyan-900/30 overflow-hidden">
        <div className="marquee-track select-none">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="text-[11px] font-black tracking-[0.4em] uppercase text-cyan-800 mx-8">
              {ship.name} · {ship.role} ·&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ── SECTIONS ── */}
      <main className="relative">
        {details.sections.map((section, i) => (
          <SectionBlock
            key={section.id}
            section={section}
            index={i}
            refCallback={(el: HTMLElement | null) => { sectionRefs.current[i] = el; }}
          />
        ))}
      </main>

      {/* ── FULL SPECS TABLE ── */}
      <SpecsTable ship={ship} />

      {/* ── FOOTER CTA ── */}
      <footer className="relative py-32 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-50" />
        <div className="relative z-10">
          <div className="text-[10px] tracking-[0.4em] text-cyan-600 uppercase mb-6 font-bold">Continue Exploring</div>
          <h2 className="text-4xl md:text-6xl font-black mb-10 text-white">
            Return to the<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">3D Experience</span>
          </h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href={`/ship/${name}`}
              className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-[12px] tracking-[0.2em] uppercase rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              View 3D Model
            </Link>
            <Link
              href="/explore"
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-black text-[12px] tracking-[0.2em] uppercase rounded-2xl transition-all hover:scale-105 active:scale-95 border border-slate-700"
            >
              Fleet Command
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── SECTION BLOCK COMPONENT ─────────────────────────────────────────────────

function SectionBlock({
  section,
  index,
  refCallback,
}: {
  section: any;
  index: number;
  refCallback: (el: HTMLElement | null) => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const isLeft = section.imagePosition !== 'left';

  useEffect(() => {
    if (!ref.current) return;
    refCallback(ref.current);
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 py-24 ${index % 2 === 0 ? 'bg-[#080c10]' : 'bg-[#0a0f14]'}`}
    >
      {/* Section header */}
      <div className={`flex items-center gap-6 mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
           style={{ transitionDelay: '0.1s' }}>
        <span className="section-number text-[80px] md:text-[120px] font-black text-white/[0.04] leading-none select-none -mb-6">
          {section.index}
        </span>
        <div>
          <div className="text-cyan-500 text-[10px] font-black tracking-[0.3em] uppercase mb-2">{section.subtitle}</div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">{section.title}</h2>
        </div>
      </div>

      {/* Separator */}
      <div className="separator mb-16 opacity-50" />

      {/* Content grid */}
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!isLeft ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        {/* Text side */}
        <div
          className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-x-0' : isLeft ? 'opacity-0 -translate-x-12' : 'opacity-0 translate-x-12'}`}
          style={{ transitionDelay: '0.2s' }}
        >
          <p className="text-slate-300 text-base md:text-lg leading-[1.9] font-light mb-10">
            {section.body}
          </p>

          {/* Stat grid */}
          {section.stats && (
            <div className="grid grid-cols-2 gap-4">
              {section.stats.map((stat: any, si: number) => (
                <div
                  key={si}
                  className={`border border-slate-800 rounded-2xl p-5 bg-slate-900/40 transition-all duration-500 hover:border-cyan-900`}
                  style={{ transitionDelay: `${0.3 + si * 0.1}s` }}
                >
                  <div className="text-[10px] font-black tracking-[0.2em] text-slate-500 uppercase mb-2">{stat.label}</div>
                  <div className="text-white font-bold text-sm leading-snug">{stat.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Image side */}
        <div
          className={`relative transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
          style={{ transitionDelay: '0.35s' }}
        >
          {/* Glow */}
          <div className="absolute -inset-4 bg-cyan-600/10 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          
          <div className="relative rounded-[2rem] overflow-hidden border border-slate-800/60 shadow-[0_30px_80px_rgba(0,0,0,0.7)] group hover:border-cyan-900/50 transition-colors">
            {/* Scanning line animation on hover */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-pulse z-20 pointer-events-none" />
            
            {/* Corner HUD brackets */}
            <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyan-500/60 z-10" />
            <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyan-500/60 z-10" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyan-500/60 z-10" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyan-500/60 z-10" />

            {/* Image label */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 bg-slate-950/80 backdrop-blur border border-slate-700/50 rounded-full text-[9px] font-mono text-cyan-400 tracking-widest uppercase">
              {section.index} / {section.subtitle}
            </div>

            <img
              src={section.image}
              alt={section.imageAlt}
              className="w-full h-[320px] md:h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FULL SPECS TABLE ─────────────────────────────────────────────────────────

function SpecsTable({ ship }: { ship: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const specs = [
    { label: 'Commissioned', value: ship.commissioned },
    { label: 'Ship Type', value: ship.displayType },
    { label: 'Displacement', value: ship.displacement },
    { label: 'Length', value: ship.length },
    { label: 'Propulsion', value: ship.propulsion },
    { label: 'Max Speed', value: ship.speed },
    { label: 'Armament', value: ship.armament },
    { label: 'Primary Role', value: ship.role },
    { label: 'Notable Features', value: ship.notableFeatures },
  ];

  return (
    <div ref={ref} className="px-8 md:px-20 py-24 bg-[#050810]">
      <div className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center gap-4 mb-12">
          <div className="h-px flex-1 bg-slate-800" />
          <h2 className="text-[11px] font-black tracking-[0.35em] uppercase text-slate-500">Full Technical Specifications</h2>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <div className="max-w-4xl mx-auto divide-y divide-slate-800/60">
          {specs.map((spec, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row md:items-center gap-2 md:gap-0 py-5 transition-all duration-500 hover:bg-slate-900/20 px-4 -mx-4 rounded-xl`}
              style={{ transitionDelay: visible ? `${i * 0.06}s` : '0s' }}
            >
              <dt className="text-[10px] font-black tracking-[0.25em] text-slate-600 uppercase md:w-48 shrink-0">
                {spec.label}
              </dt>
              <dd className="text-slate-200 font-medium text-sm md:text-base leading-relaxed">
                {spec.value}
              </dd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
