"use client";

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import './landing.css';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // -----------------------------------------------------------------------------
    // Navigation & Mobile Menu (Adapted for React/Next.js)
    // -----------------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMobile = document.getElementById('navMobile');
    const navLinks = document.querySelectorAll('.nav-mobile-link');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const toggleMenu = () => {
        const isExpanded = navToggle?.getAttribute('aria-expanded') === 'true';
        navToggle?.setAttribute('aria-expanded', String(!isExpanded));
        navMobile?.classList.toggle('open');
    };
    navToggle?.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle?.setAttribute('aria-expanded', 'false');
            navMobile?.classList.remove('open');
        });
    });

    // -----------------------------------------------------------------------------
    // Intersection Observers for Animations
    // -----------------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-step, .voyage-track');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                const rect = entry.target.getBoundingClientRect();
                if (rect.top > window.innerHeight) {
                    entry.target.classList.remove('active');
                }
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
    
    const sections = document.querySelectorAll('.section');
    const navItems = document.querySelectorAll('.nav-link');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(sec => sectionObserver.observe(sec));
    
    const aboutSection = document.getElementById('about');
    const aboutBg = document.querySelector('.about-bg-img') as HTMLElement;
    
    const parallaxScroll = () => {
        if (!aboutSection || !aboutBg) return;
        const rect = aboutSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const yOffset = (scrollPercent - 0.5) * 50; 
            aboutBg.style.transform = `translateY(${yOffset}px)`;
        }
    };
    window.addEventListener('scroll', parallaxScroll, { passive: true });

    // -----------------------------------------------------------------------------
    // Live HUD Updates & Dynamic Data Fill
    // -----------------------------------------------------------------------------
    const coordsEl = document.getElementById('hudCoords');
    const vesselsEl = document.getElementById('hudVessels');
    const lastSyncEl = document.getElementById('lastSync');
    
    let lat = 12.000;
    let lon = 80.000;
    
    const hudInterval = setInterval(() => {
        lat += (Math.random() - 0.5) * 0.001;
        lon += (Math.random() - 0.5) * 0.001;
        
        const latStr = lat.toFixed(3) + '°N';
        const lonStr = lon.toFixed(3) + '°E';
        
        if (coordsEl) coordsEl.textContent = `${latStr} ${lonStr}`;
        
        if (vesselsEl) {
            const current = parseInt(vesselsEl.textContent || "250", 10);
            const delta = Math.floor(Math.random() * 3) - 1;
            const next = Math.max(240, Math.min(260, current + delta));
            vesselsEl.textContent = next.toString();
        }
    }, 3000);
    
    const syncInterval = setInterval(() => {
        if (!lastSyncEl) return;
        const now = new Date();
        const hrs = String(now.getUTCHours()).padStart(2, '0');
        const mins = String(now.getUTCMinutes()).padStart(2, '0');
        const secs = String(now.getUTCSeconds()).padStart(2, '0');
        lastSyncEl.textContent = `${hrs}:${mins}:${secs} UTC`;
    }, 1000);

    // -----------------------------------------------------------------------------
    // Number Counters
    // -----------------------------------------------------------------------------
    const counters = document.querySelectorAll('.stat-value, .about-stat-value');
    
    const animateValue = (obj: any, start: number, end: number, duration: number) => {
        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            obj.innerHTML = Math.floor(easeProgress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end;
            }
        };
        window.requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target as HTMLElement;
                const endVal = parseInt(target.getAttribute('data-target') || '0', 10);
                animateValue(target, 0, endVal, 2000);
                obs.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(c => counterObserver.observe(c));

    // -----------------------------------------------------------------------------
    // WebGL / Canvas Waves Animation
    // -----------------------------------------------------------------------------
    const canvas = canvasRef.current;
    let waveAnimId: number;
    
    if (canvas) {
        const ctx = canvas.getContext('2d', { alpha: false });
        if (ctx) {
            let width = window.innerWidth;
            let height = window.innerHeight;
            let time = 0;
            
            const waves = [
                { amplitude: 30, frequency: 0.002, speed: 0.015, offset: 0, color: 'rgba(10, 25, 45, 1)'},
                { amplitude: 40, frequency: 0.0015, speed: 0.01, offset: 100, color: 'rgba(15, 35, 60, 0.8)'},
                { amplitude: 20, frequency: 0.003, speed: 0.02, offset: 200, color: 'rgba(25, 55, 80, 0.6)'},
                { amplitude: 10, frequency: 0.005, speed: 0.03, offset: 300, color: 'rgba(77, 184, 200, 0.15)'}
            ];
            
            const resize = () => {
                width = window.innerWidth;
                height = window.innerHeight;
                const dpr = window.devicePixelRatio || 1;
                canvas.width = width * dpr;
                canvas.height = height * dpr;
                ctx.scale(dpr, dpr);
            };
            
            window.addEventListener('resize', resize);
            resize();
            
            const drawMesh = (yPos: number, waveIndex: number) => {
                if (waveIndex !== 2) return;
                ctx.strokeStyle = 'rgba(77, 184, 200, 0.05)';
                ctx.lineWidth = 1;
                
                for (let x = 0; x <= width; x += 50) {
                    ctx.beginPath();
                    ctx.moveTo(x, height);
                    const w = waves[waveIndex];
                    const y = yPos + Math.sin(x * w.frequency + time * w.speed + w.offset) * w.amplitude;
                    ctx.lineTo(x, y);
                    ctx.stroke();
                }
            };
            
            const render = () => {
                ctx.fillStyle = '#020c18';
                ctx.fillRect(0, 0, width, height);
                
                const seaLevel = height * 0.65;
                
                waves.forEach((wave, index) => {
                    ctx.beginPath();
                    ctx.moveTo(0, height);
                    ctx.lineTo(0, seaLevel);
                    
                    for (let x = 0; x <= width; x += 10) {
                        let y = seaLevel + 
                                Math.sin(x * wave.frequency + time * wave.speed + wave.offset) * wave.amplitude +
                                Math.cos(x * wave.frequency * 0.5 + time * wave.speed * 1.5) * (wave.amplitude * 0.5);
                        
                        const perspective = 1 - (index * 0.1);
                        y = seaLevel + (y - seaLevel) * perspective;
                        y -= index * 15;
                        
                        ctx.lineTo(x, y);
                    }
                    
                    ctx.lineTo(width, height);
                    ctx.closePath();
                    
                    ctx.fillStyle = wave.color;
                    ctx.fill();
                    
                    drawMesh(seaLevel, index);
                    
                    if (index > 1) {
                        ctx.strokeStyle = `rgba(77, 184, 200, ${0.1 * index})`;
                        ctx.lineWidth = 2;
                        ctx.stroke();
                    }
                });
                
                time += 1;
                waveAnimId = requestAnimationFrame(render);
            };
            
            render();
            
            return () => {
                window.removeEventListener('resize', resize);
                cancelAnimationFrame(waveAnimId);
            };
        }
    }

    return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('scroll', parallaxScroll);
        navToggle?.removeEventListener('click', toggleMenu);
        clearInterval(hudInterval);
        clearInterval(syncInterval);
        observer.disconnect();
        sectionObserver.disconnect();
        counterObserver.disconnect();
    };
  }, []);

  return (
    <div className="landing-wrapper">
      {/* ═══════════════════════════════════════════════════ */}
      {/* NAV                                                 */}
      {/* ═══════════════════════════════════════════════════ */}
      <nav id="navbar" className="navbar" aria-label="Primary navigation">
        <div className="nav-container">
          <a href="#hero" className="nav-logo" aria-label="NavalXR Home">
            <div className="logo-icon" aria-hidden="true">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="20,4 36,30 4,30" stroke="#c9a84c" strokeWidth="1.5" fill="none" opacity="0.9"/>
                <circle cx="20" cy="20" r="6" stroke="#4db8c8" strokeWidth="1" fill="none" opacity="0.7"/>
                <line x1="20" y1="4" x2="20" y2="36" stroke="#4db8c8" strokeWidth="0.8" opacity="0.4"/>
                <line x1="4" y1="20" x2="36" y2="20" stroke="#4db8c8" strokeWidth="0.8" opacity="0.4"/>
                <circle cx="20" cy="4" r="2" fill="#c9a84c"/>
              </svg>
            </div>
            <span className="logo-text">NAVALXR</span>
          </a>
          <ul className="nav-links" role="list">
            <li><a href="#hero" className="nav-link active">Home</a></li>
            <li><a href="#workflow" className="nav-link">Training</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><Link href="/explore" className="nav-link">3D Fleet</Link></li>
            <li><a href="#" className="nav-link">Modules</a></li>
          </ul>
          <div className="nav-actions">
            <div className="nav-status" aria-label="System status: Live">
              <span className="status-dot" aria-hidden="true"></span>
              <span className="status-text">LIVE</span>
            </div>
            <Link href="/explore" className="btn btn-nav" id="nav-cta">Access System</Link>
          </div>
          <button className="nav-toggle" id="navToggle" aria-label="Toggle navigation menu" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
        <div className="nav-mobile" id="navMobile" role="menu" aria-hidden="true">
          <a href="#hero" className="nav-mobile-link">Home</a>
          <a href="#workflow" className="nav-mobile-link">Training</a>
          <a href="#about" className="nav-mobile-link">About</a>
          <Link href="/explore" className="nav-mobile-link">3D Fleet</Link>
          <a href="#" className="nav-mobile-link">Modules</a>
          <Link href="/explore" className="btn btn-primary mobile-btn">Access System</Link>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════ */}
      {/* SECTION 1 — HERO                                    */}
      {/* ═══════════════════════════════════════════════════ */}
      <section id="hero" className="section section-hero" aria-labelledby="hero-headline">
        {/* Background Video */}
        <video id="heroVideoBg" className="hero-bg-video" autoPlay loop muted playsInline>
          <source src="/12922312_3840_2160_30fps.mp4" type="video/mp4" />
        </video>
        
        {/* Hero content */}
        <div className="hero-content" role="main">
          <div className="hero-eyebrow reveal-up">
            <span className="eyebrow-tag" aria-label="Status">
              <span className="pulse-dot" aria-hidden="true"></span>
              Interactive Naval Training
            </span>
            <span className="divider-line" aria-hidden="true"></span>
            <span className="eyebrow-sub">3D, AR & VR Exploration</span>
          </div>

          <h1 id="hero-headline" className="hero-headline reveal-up delay-1">
            <span className="headline-line">Immersive Naval</span>
            <span className="headline-line accent-line">Education.</span>
          </h1>

          <p className="hero-sub reveal-up delay-2">
            Explore famous Indian naval vessels like INS Vikrant, INS Kolkata, and INS Kursura.<br className="br-desktop"/>
            Learn ship systems and practice mission-based training scenarios directly in your browser.
          </p>

          <div className="hero-ctas reveal-up delay-3">
            <Link href="/explore" className="btn btn-primary" id="hero-primary-cta">
              <span>EXPLORE 3d MODELS</span>
              <svg className="btn-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <a href="#workflow" className="btn btn-secondary" id="hero-secondary-cta">
              <span>Start Training</span>
            </a>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* SECTION 2 — WORKFLOW                                */}
      {/* ═══════════════════════════════════════════════════ */}
      <section id="workflow" className="section section-workflow" aria-labelledby="workflow-headline">
        <div className="workflow-bg" aria-hidden="true">
          <div className="wf-grid"></div>
          <div className="wf-glow-left"></div>
          <div className="wf-glow-right"></div>
          <div className="sonar-pulse" aria-hidden="true"></div>
        </div>

        <div className="workflow-container">
          <header className="section-header reveal-up">
            <div className="section-eyebrow">
              <span className="eyebrow-line" aria-hidden="true"></span>
              <span>TRAINING MODULES</span>
              <span className="eyebrow-line" aria-hidden="true"></span>
            </div>
            <h2 id="workflow-headline" className="section-title">Interactive Education Flow</h2>
            <p className="section-sub">Experience immersive learning through guided exploration, system understanding, and practical mission scenarios.</p>
          </header>

          <div className="voyage-track reveal-fade" aria-label="Operational workflow steps">
            <div className="route-connector" aria-hidden="true">
              <svg className="route-svg" viewBox="0 0 1200 160" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path className="route-base-line" d="M 100,80 C 200,80 250,40 320,40 C 390,40 410,120 480,120 C 550,120 570,40 640,40 C 710,40 730,120 800,120 C 870,120 890,40 960,40 C 1030,40 1050,80 1100,80" stroke="#1a3a5c" strokeWidth="2" strokeDasharray="6 4"/>
                <path className="route-glow-line" d="M 100,80 C 200,80 250,40 320,40 C 390,40 410,120 480,120 C 550,120 570,40 640,40 C 710,40 730,120 800,120 C 870,120 890,40 960,40 C 1030,40 1050,80 1100,80" stroke="#4db8c8" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5"/>
                <circle className="ship-dot" cx="100" cy="80" r="5" fill="#c9a84c"/>
              </svg>
            </div>

            <div className="voyage-steps">
              <article className="voyage-step step-top reveal-step" style={{'--step-delay': '0.1s'} as any} data-step="01">
                <div className="step-node" aria-hidden="true">
                  <div className="node-ring"></div>
                  <div className="node-core">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#4db8c8" strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M2 17l10 5 10-5" stroke="#4db8c8" strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M2 12l10 5 10-5" stroke="#4db8c8" strokeWidth="1.5" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div className="step-connector-vert" aria-hidden="true"></div>
                <div className="step-card">
                  <div className="step-card-header">
                    <span className="step-num">01</span>
                    <span className="step-badge">EXPLORE</span>
                  </div>
                  <h3 className="step-title">3D Ship Models</h3>
                  <p className="step-desc">Interactive 360-degree viewing of massive vessels including INS Vikrant, INS Kolkata, and INS Kursura. Rotate, pan, and zoom into structural features.</p>
                  <div className="step-indicators" aria-hidden="true">
                    <span className="indicator-item">Exterior</span>
                    <span className="indicator-item">Structure</span>
                  </div>
                </div>
              </article>

              <article className="voyage-step step-bottom reveal-step" style={{'--step-delay': '0.2s'} as any} data-step="02">
                <div className="step-card">
                  <div className="step-card-header">
                    <span className="step-num">02</span>
                    <span className="step-badge">LEARN</span>
                  </div>
                  <h3 className="step-title">Internal Compartments</h3>
                  <p className="step-desc">Dive beneath the deck to explore critical ship systems, components, and machinery. Technical blueprints and detailed part breakdowns guide your learning.</p>
                  <div className="step-indicators" aria-hidden="true">
                    <span className="indicator-item">Machinery</span>
                    <span className="indicator-item">Systems</span>
                  </div>
                </div>
                <div className="step-connector-vert" aria-hidden="true"></div>
                <div className="step-node" aria-hidden="true">
                  <div className="node-ring"></div>
                  <div className="node-core">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" stroke="#4db8c8" strokeWidth="1.5"/>
                      <path d="M21 21l-4.35-4.35" stroke="#4db8c8" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M8 11h6M11 8v6" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>
              </article>

              <article className="voyage-step step-top reveal-step" style={{'--step-delay': '0.3s'} as any} data-step="03">
                <div className="step-node" aria-hidden="true">
                  <div className="node-ring"></div>
                  <div className="node-core">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#4db8c8" strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M9 12l2 2 4-4" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                <div className="step-connector-vert" aria-hidden="true"></div>
                <div className="step-card">
                  <div className="step-card-header">
                    <span className="step-num">03</span>
                    <span className="step-badge">PRACTICE</span>
                  </div>
                  <h3 className="step-title">Emergency Response</h3>
                  <p className="step-desc">Test your readiness in simulated high-pressure situations such as emergency fire response and damage control drills within the VR environment.</p>
                  <div className="step-indicators" aria-hidden="true">
                    <span className="indicator-item">Fire Drill</span>
                    <span className="indicator-item">Safety</span>
                  </div>
                </div>
              </article>

              <article className="voyage-step step-bottom reveal-step" style={{'--step-delay': '0.4s'} as any} data-step="04">
                <div className="step-card">
                  <div className="step-card-header">
                    <span className="step-num">04</span>
                    <span className="step-badge">ACTION</span>
                  </div>
                  <h3 className="step-title">Equipment Inspection</h3>
                  <p className="step-desc">Interact with complex onboard machinery to perform maintenance checks. Follow standard operational procedures and report real-time inspection results.</p>
                  <div className="step-indicators" aria-hidden="true">
                    <span className="indicator-item">Maintenance</span>
                    <span className="indicator-item">Checklist</span>
                  </div>
                </div>
                <div className="step-connector-vert" aria-hidden="true"></div>
                <div className="step-node" aria-hidden="true">
                  <div className="node-ring"></div>
                  <div className="node-core">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M22 2L11 13" stroke="#4db8c8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 2L15 22l-4-9-9-4 20-7z" stroke="#4db8c8" strokeWidth="1.5" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </article>
            </div>

            <div className="voyage-mobile" aria-label="Operational workflow steps (mobile)">
              <div className="mobile-route-line" aria-hidden="true"></div>
              <div className="mobile-step">
                <div className="ms-node" aria-hidden="true"><span>01</span></div>
                <div className="ms-card"><h3>3D Ship Models</h3><p>Interactive 360-degree viewing of massive vessels including INS Vikrant, INS Kolkata, and INS Kursura.</p></div>
              </div>
              <div className="mobile-step">
                <div className="ms-node" aria-hidden="true"><span>02</span></div>
                <div className="ms-card"><h3>Internal Compartments</h3><p>Dive beneath the deck to explore critical ship systems, components, and machinery.</p></div>
              </div>
              <div className="mobile-step">
                <div className="ms-node" aria-hidden="true"><span>03</span></div>
                <div className="ms-card"><h3>Emergency Response</h3><p>Test your readiness in simulated high-pressure situations such as emergency fire response.</p></div>
              </div>
              <div className="mobile-step">
                <div className="ms-node" aria-hidden="true"><span>04</span></div>
                <div className="ms-card"><h3>Equipment Inspection</h3><p>Interact with complex onboard machinery to perform maintenance checks via standard procedures.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════ */}
      {/* SECTION 3 — ABOUT                                   */}
      {/* ═══════════════════════════════════════════════════ */}
      <section id="about" className="section section-about" aria-labelledby="about-headline">
        <div className="about-bg" id="aboutBg" aria-hidden="true">
          <div className="about-bg-img"></div>
          <div className="about-overlay-gradient"></div>
          <div className="about-overlay-vignette"></div>
        </div>

        <div className="about-atmosphere" aria-hidden="true">
          <div className="about-mist about-mist-1"></div>
          <div className="about-mist about-mist-2"></div>
        </div>

        <div className="about-container">
          <div className="about-grid">

            <div className="about-text-col">
              <div className="section-eyebrow reveal-up">
                <span className="eyebrow-line" aria-hidden="true"></span>
                <span>ABOUT NAVAL TRAINING</span>
                <span className="eyebrow-line" aria-hidden="true"></span>
              </div>

              <h2 id="about-headline" className="section-title reveal-up delay-1">
                Immersive Education<br/>For Naval Enthusiasts.
              </h2>

              <p className="about-para reveal-up delay-2">
                Our platform aims to make naval education more interactive, engaging, and realistic. We bridge the gap between traditional learning and modern immersive technology, delivering 3D visualization directly in the browser.
              </p>

              <div className="about-values reveal-up delay-2">
                <div className="value-item">
                  <div className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#c9a84c" strokeWidth="1.5"/>
                    </svg>
                  </div>
                  <div className="value-text">
                    <h3 className="value-title">Immersive 3D Exploration</h3>
                    <p>Detailed models and cutaways allow students to visualize scale and mechanics like never before.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="#c9a84c" strokeWidth="1.5"/>
                      <path d="M12 6v6l4 2" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="value-text">
                    <h3 className="value-title">Realistic Training Scenarios</h3>
                    <p>Gamified mission-based modules ensure procedures are fully understood through active practice.</p>
                  </div>
                </div>
                <div className="value-item">
                  <div className="value-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
                      <circle cx="9" cy="7" r="4" stroke="#c9a84c" strokeWidth="1.5"/>
                      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div className="value-text">
                    <h3 className="value-title">Accessible Anywhere</h3>
                    <p>AR/VR tech delivered directly in the browser across both desktop and mobile networks.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-visual-col reveal-up delay-2" aria-hidden="true">
              <div className="about-panel">
                <div className="panel-header">
                  <span className="panel-dot"></span>
                  <span className="panel-dot"></span>
                  <span className="panel-dot"></span>
                  <span className="panel-title">NAVAL INTELLIGENCE SYSTEM</span>
                </div>
                <div className="panel-radar">
                  <div className="radar-base">
                    <div className="radar-circle r1"></div>
                    <div className="radar-circle r2"></div>
                    <div className="radar-circle r3"></div>
                    <div className="radar-sweep"></div>
                    <div className="radar-blip b1"></div>
                    <div className="radar-blip b2"></div>
                    <div className="radar-blip b3"></div>
                    <div className="radar-crosshair"></div>
                  </div>
                </div>
                <div className="panel-rows">
                  <div className="panel-row">
                    <span className="pr-label">SYSTEM</span>
                    <span className="pr-value green">● ONLINE</span>
                  </div>
                  <div className="panel-row">
                    <span className="pr-label">MODULE</span>
                    <span className="pr-value">FIRE DRILL</span>
                  </div>
                  <div className="panel-row">
                    <span className="pr-label">VESSEL</span>
                    <span className="pr-value">INS VIKRANT</span>
                  </div>
                  <div className="panel-row">
                    <span className="pr-label">PROGRESS</span>
                    <span className="pr-value amber">◆ 85% COMPLETED</span>
                  </div>
                  <div className="panel-row">
                    <span className="pr-label">RUNTIME</span>
                    <span className="pr-value" id="lastSync">--:--:-- UTC</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <footer className="site-footer" role="contentinfo">
          <div className="footer-inner">
            <span className="footer-logo">NAVALXR</span>
            <span className="footer-copy">© 2026 NavalXR Systems. Serving India's Maritime Defense.</span>
            <div className="footer-links">
              <a href="#">Privacy</a>
              <a href="#">Security</a>
              <a href="#">Compliance</a>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}
