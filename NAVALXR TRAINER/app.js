/**
 * NavalXR - Main Application Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initHudUpdates();
    initCounters();
    initWaveCanvas();
});

// -----------------------------------------------------------------------------
// Navigation & Mobile Menu
// -----------------------------------------------------------------------------
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMobile = document.getElementById('navMobile');
    const navLinks = document.querySelectorAll('.nav-mobile-link');
    
    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        navMobile.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            navMobile.classList.remove('open');
        });
    });
}

// -----------------------------------------------------------------------------
// Intersection Observers for Animations
// -----------------------------------------------------------------------------
function initScrollAnimations() {
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-step, .voyage-track');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: stop observing once revealed
                // observer.unobserve(entry.target);
            } else {
                // If we want them to re-animate on scroll back up, keep this
                // Otherwise remove it for one-time animation
                const rect = entry.target.getBoundingClientRect();
                if (rect.top > window.innerHeight) {
                    entry.target.classList.remove('active');
                }
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));
    
    // Active Navigation Highlighting based on Section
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
    
    // Parallax logic for About section background
    const aboutSection = document.getElementById('about');
    const aboutBg = document.querySelector('.about-bg-img');
    
    window.addEventListener('scroll', () => {
        const rect = aboutSection.getBoundingClientRect();
        // If about section is in viewport
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            // Move bg slightly for parallax
            const yOffset = (scrollPercent - 0.5) * 50; 
            aboutBg.style.transform = `translateY(${yOffset}px)`;
        }
    }, { passive: true });
}

// -----------------------------------------------------------------------------
// Live HUD Updates & Dynamic Data Fill
// -----------------------------------------------------------------------------
function initHudUpdates() {
    const coordsEl = document.getElementById('hudCoords');
    const vesselsEl = document.getElementById('hudVessels');
    const lastSyncEl = document.getElementById('lastSync');
    
    // Base coordinates - Indian Ocean region roughly
    let lat = 12.000;
    let lon = 80.000;
    
    setInterval(() => {
        // Randomly drift coordinates slightly to simulate vessel movement focus
        lat += (Math.random() - 0.5) * 0.001;
        lon += (Math.random() - 0.5) * 0.001;
        
        const latStr = lat.toFixed(3) + '°N';
        const lonStr = lon.toFixed(3) + '°E';
        
        if (coordsEl) coordsEl.textContent = `${latStr} ${lonStr}`;
        
        // Slightly fluctuate vessel count
        if (vesselsEl) {
            const current = parseInt(vesselsEl.textContent);
            const delta = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
            const next = Math.max(240, Math.min(260, current + delta));
            vesselsEl.textContent = next;
        }
        
    }, 3000);
    
    // Update local UTC time
    setInterval(() => {
        if (!lastSyncEl) return;
        const now = new Date();
        const hrs = String(now.getUTCHours()).padStart(2, '0');
        const mins = String(now.getUTCMinutes()).padStart(2, '0');
        const secs = String(now.getUTCSeconds()).padStart(2, '0');
        lastSyncEl.textContent = `${hrs}:${mins}:${secs} UTC`;
    }, 1000);
}

// -----------------------------------------------------------------------------
// Number Counters
// -----------------------------------------------------------------------------
function initCounters() {
    const counters = document.querySelectorAll('.stat-value, .about-stat-value');
    
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target'));
                animateValue(target, 0, endVal, 2000);
                obs.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(c => observer.observe(c));
    
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // ease out
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            obj.innerHTML = Math.floor(easeProgress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end; // Ensure final target is hit
            }
        };
        window.requestAnimationFrame(step);
    }
}

// -----------------------------------------------------------------------------
// WebGL / Canvas Waves Animation
// Lightweight 2D canvas procedural wave to simulate 3D ocean depth
// -----------------------------------------------------------------------------
function initWaveCanvas() {
    const canvas = document.getElementById('waveCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d', { alpha: false });
    
    let width, height;
    let time = 0;
    
    // Wave parameters
    const waves = [
        { amplitude: 30, frequency: 0.002, speed: 0.015, offset: 0, color: 'rgba(10, 25, 45, 1)'},
        { amplitude: 40, frequency: 0.0015, speed: 0.01, offset: 100, color: 'rgba(15, 35, 60, 0.8)'},
        { amplitude: 20, frequency: 0.003, speed: 0.02, offset: 200, color: 'rgba(25, 55, 80, 0.6)'},
        { amplitude: 10, frequency: 0.005, speed: 0.03, offset: 300, color: 'rgba(77, 184, 200, 0.15)'}
    ];
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        // Adjust for device pixel ratio for sharpness
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.scale(dpr, dpr);
    }
    
    window.addEventListener('resize', resize);
    resize();
    
    // Draw grid lines to give it a tactical / digital mesh look
    function drawMesh(yPos, waveIndex) {
        if (waveIndex !== 2) return; // Only draw mesh on one layer
        
        ctx.strokeStyle = 'rgba(77, 184, 200, 0.05)';
        ctx.lineWidth = 1;
        
        // Draw vertical lines that move with the wave
        const step = 50;
        for (let x = 0; x <= width; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, height);
            
            // Calculate y at this x
            const w = waves[waveIndex];
            const y = yPos + Math.sin(x * w.frequency + time * w.speed + w.offset) * w.amplitude;
            
            ctx.lineTo(x, y);
            ctx.stroke();
        }
    }
    
    function render() {
        // Clear background
        ctx.fillStyle = '#020c18'; // Base background
        ctx.fillRect(0, 0, width, height);
        
        // Base sea level is below center
        const seaLevel = height * 0.65;
        
        // Draw mountains / distant waves
        
        waves.forEach((wave, index) => {
            ctx.beginPath();
            ctx.moveTo(0, height);
            ctx.lineTo(0, seaLevel);
            
            // Render bezier curve essentially through points
            for (let x = 0; x <= width; x += 10) {
                // Combine math sine waves for realistic erratic movement
                let y = seaLevel + 
                        Math.sin(x * wave.frequency + time * wave.speed + wave.offset) * wave.amplitude +
                        Math.cos(x * wave.frequency * 0.5 + time * wave.speed * 1.5) * (wave.amplitude * 0.5);
                
                // Add perspective depth (waves get smaller further back)
                // index 0 is foreground, index 3 is background
                const perspective = 1 - (index * 0.1);
                y = seaLevel + (y - seaLevel) * perspective;
                
                // Lower the background waves slightly
                y -= index * 15;
                
                ctx.lineTo(x, y);
            }
            
            ctx.lineTo(width, height);
            ctx.closePath();
            
            ctx.fillStyle = wave.color;
            ctx.fill();
            
            drawMesh(seaLevel, index);
            
            // Add highlights to the wave crests
            if (index > 1) {
                ctx.strokeStyle = `rgba(77, 184, 200, ${0.1 * index})`;
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        });
        
        time += 1;
        requestAnimationFrame(render);
    }
    
    render();
}
