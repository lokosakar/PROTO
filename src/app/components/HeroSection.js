'use client';
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function HeroSection() {
  const heroRef = useRef(null);
  const textWrapperRef = useRef(null);
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const marqueeRef = useRef(null);
  const scrollLineRef = useRef(null);
  const spotlightRef = useRef(null);
  
  // State buat angka koordinat palsu di pojok layar
  const [coords, setCoords] = useState({ x: '0.000', y: '0.000' });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline();

    tl.fromTo([firstNameRef.current, lastNameRef.current], 
      { y: '100%', rotate: 5, opacity: 0, filter: 'blur(10px)' },
      { y: '0%', rotate: 0, opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power4.out', stagger: 0.2, delay: 0.2 }
    )
    .fromTo(marqueeRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' }, "-=1")
    .fromTo('.viewport-ui', { opacity: 0 }, { opacity: 0.5, duration: 2, ease: 'power2.out' }, "-=1");

    gsap.to(marqueeRef.current, { xPercent: -50, repeat: -1, duration: 20, ease: "linear" });

    gsap.to(scrollLineRef.current, {
      scaleY: 0, transformOrigin: "bottom", repeat: -1, yoyo: true, duration: 1.5, ease: "power2.inOut"
    });

    gsap.to(textWrapperRef.current, {
      y: -200, opacity: 0, filter: 'blur(10px)',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 }
    });

  }, []);

  const handleMouseMove = (e) => {
    if (!textWrapperRef.current || !spotlightRef.current) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const xPos = (clientX / innerWidth - 0.5) * 2;
    const yPos = (clientY / innerHeight - 0.5) * 2;

    // Update angka koordinat di pojok layar
    setCoords({ x: xPos.toFixed(3), y: yPos.toFixed(3) });

    // 3D Tilt Teks
    gsap.to(textWrapperRef.current, {
      rotateX: yPos * -10, rotateY: xPos * 10, duration: 0.5, ease: 'power2.out', transformPerspective: 1000
    });

    // Spotlight ngikutin mouse
    gsap.to(spotlightRef.current, {
      x: clientX, y: clientY, duration: 0.8, ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(textWrapperRef.current, { rotateX: 0, rotateY: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
    setCoords({ x: '0.000', y: '0.000' });
  };

  return (
    <section 
      ref={heroRef} 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ 
        height: '100vh', width: '100vw', position: 'relative', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', overflow: 'hidden', zIndex: 2, perspective: '1000px'
      }}
    >
      {/* 1. TEXTURE: Cinematic Film Grain / Noise */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, opacity: 0.05, background: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }} />

      {/* 2. LIGHTING: Dynamic Mouse Spotlight */}
      <div 
        ref={spotlightRef} 
        style={{ position: 'absolute', top: 0, left: 0, width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 60%)', transform: 'translate(-50%, -50%)', pointerEvents: 'none', zIndex: 1, borderRadius: '50%' }} 
      />

      {/* 3. VIEWPORT UI: Elemen sudut & Koordinat */}
      <div className="viewport-ui" style={{ position: 'absolute', top: '40px', left: '40px', width: '20px', height: '20px', borderTop: '1px solid var(--gold-accent)', borderLeft: '1px solid var(--gold-accent)' }} />
      <div className="viewport-ui" style={{ position: 'absolute', top: '40px', right: '40px', width: '20px', height: '20px', borderTop: '1px solid var(--gold-accent)', borderRight: '1px solid var(--gold-accent)' }} />
      <div className="viewport-ui" style={{ position: 'absolute', bottom: '120px', left: '40px', width: '20px', height: '20px', borderBottom: '1px solid var(--gold-accent)', borderLeft: '1px solid var(--gold-accent)' }} />
      
      <div className="viewport-ui" style={{ position: 'absolute', top: '50px', left: '70px', color: 'var(--gold-accent)', fontSize: '0.6rem', letterSpacing: '0.2em', fontFamily: 'monospace' }}>
        X: {coords.x} <br/> Y: {coords.y}
      </div>

      <div className="viewport-ui" style={{ position: 'absolute', top: '50px', right: '70px', color: 'var(--gold-accent)', fontSize: '0.6rem', letterSpacing: '0.2em', textAlign: 'right', fontFamily: 'monospace' }}>
        SYS.ONLINE <br/> V.1.0.0
      </div>

      {/* Container Utama Teks */}
      <div ref={textWrapperRef} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 5vw', pointerEvents: 'none', zIndex: 3 }}>
        <div style={{ overflow: 'hidden', display: 'flex', width: '100%', justifyContent: 'flex-start' }}>
          <h1 ref={firstNameRef} style={{ fontSize: 'clamp(5rem, 12vw, 15rem)', fontWeight: 200, margin: 0, color: 'var(--text-light)', lineHeight: 0.9, letterSpacing: '-0.02em' }}>
            LIONEL
          </h1>
        </div>
        
        <div style={{ overflow: 'hidden', display: 'flex', width: '100%', justifyContent: 'flex-end' }}>
          <h1 
            ref={lastNameRef} 
            style={{ 
              fontSize: 'clamp(5rem, 12vw, 15rem)', fontWeight: 200, margin: 0, color: 'transparent', WebkitTextStroke: '2px var(--gold-accent)', lineHeight: 0.9, letterSpacing: '-0.02em', marginLeft: '10vw',
              transition: 'all 0.5s ease', pointerEvents: 'auto', cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = 'var(--gold-accent)';
              e.target.style.textShadow = '0 0 40px rgba(212,175,55,0.4)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'transparent';
              e.target.style.textShadow = 'none';
            }}
          >
            LIAUW
          </h1>
        </div>
      </div>

      {/* Marquee */}
      <div style={{ position: 'absolute', bottom: '40px', width: '100vw', overflow: 'hidden', borderTop: '1px solid rgba(212, 175, 55, 0.1)', borderBottom: '1px solid rgba(212, 175, 55, 0.1)', padding: '15px 0', background: 'rgba(15, 26, 20, 0.3)', backdropFilter: 'blur(5px)', zIndex: 3 }}>
        <div ref={marqueeRef} style={{ display: 'flex', width: 'fit-content', whiteSpace: 'nowrap' }}>
          {Array(2).fill("CREATIVE DEVELOPER ✦ DIGITAL ARCHITECT ✦ INTERACTIVE EXPERIENCES ✦ ").map((text, i) => (
            <span key={i} style={{ color: 'var(--gold-accent)', fontSize: '0.8rem', letterSpacing: '0.2em', paddingRight: '2rem', opacity: 0.7 }}>
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{ position: 'absolute', bottom: '130px', right: '5vw', display: 'flex', alignItems: 'center', gap: '15px', zIndex: 3 }}>
        <span style={{ color: 'var(--text-light)', fontSize: '0.6rem', letterSpacing: '0.3em', transform: 'rotate(90deg)', transformOrigin: 'left', opacity: 0.7 }}>SCROLL</span>
        <div style={{ width: '1px', height: '60px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
          <div ref={scrollLineRef} style={{ width: '100%', height: '100%', background: 'var(--gold-accent)' }} />
        </div>
      </div>

    </section>
  );
}