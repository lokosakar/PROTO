'use client';
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const arsenal = [
  {
    id: "01",
    category: "INTERACTIVE WEB",
    desc: "Cinematic frontend architectures.",
    techs: ["Next.js", "GSAP", "Lenis", "React"]
  },
  {
    id: "02",
    category: "IMMERSIVE 3D",
    desc: "Performant spatial web experiences.",
    techs: ["Babylon.js", "WebGL", "3D Modeling"]
  },
  {
    id: "03",
    category: "GAME ENVIRONMENTS",
    desc: "Interactive worlds & level mechanics.",
    techs: ["Roblox Studio", "Lua Scripting", "Level Design"]
  },
  {
    id: "04",
    category: "LOGIC SYSTEMS",
    desc: "Complex data & AI-driven workflows.",
    techs: ["Data Automation", "VBA", "Gemini AI"]
  }
];

export default function TechSection() {
  const sectionRef = useRef(null);
  const listRefs = useRef([]);
  const floatingPanelRef = useRef(null);
  const pillRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const addToRefs = (el) => { if (el && !listRefs.current.includes(el)) listRefs.current.push(el); };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Cinematic Scroll Reveal buat List Raksasa (Muncul dari bawah garis)
    gsap.fromTo(listRefs.current,
      { y: 150, opacity: 0, rotateX: -30, transformPerspective: 1000 },
      {
        y: 0, opacity: 1, rotateX: 0, stagger: 0.1, duration: 1.5, ease: 'expo.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }
      }
    );

    // 2. Setup Floating Glass Panel yang ngikutin Mouse (Super Smooth)
    const xTo = gsap.quickTo(floatingPanelRef.current, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(floatingPanelRef.current, "y", { duration: 0.5, ease: "power3" });
    
    // Distorsi fisika (miring) pas mouse gerak cepet
    let lastX = 0;
    const handleMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      
      const speed = e.clientX - lastX;
      lastX = e.clientX;
      
      // Bikin panelnya miring dikit ngikutin kecepatan tarikan mouse
      gsap.to(floatingPanelRef.current, { 
        rotate: speed * 0.05, 
        skewX: speed * -0.05,
        duration: 0.5, ease: "power2.out" 
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Efek saat Hover Teks (God-tier Interactivity)
  useEffect(() => {
    if (activeIndex !== null) {
      // Panel Kaca Muncul
      gsap.to(floatingPanelRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.5)' });
      
      // Pil/Tags (Next.js, dll) meledak muncul ke atas dengan stagger
      gsap.fromTo(pillRefs.current, 
        { y: 30, opacity: 0, scale: 0.5 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.05, duration: 0.5, ease: 'back.out(2)' }
      );
    } else {
      // Panel Kaca Ngilang
      gsap.to(floatingPanelRef.current, { opacity: 0, scale: 0.8, duration: 0.4, ease: 'power3.inOut' });
    }
  }, [activeIndex]);

  return (
    <section 
      ref={sectionRef} 
      style={{ 
        background: 'transparent', zIndex: 11, padding: '15rem 0', minHeight: '100vh', 
        position: 'relative', overflow: 'hidden'
      }}
    >
      {/* --- FLOATING UI (Ngumpet ngikutin kursor, muncul pas di-hover) --- */}
      <div 
        ref={floatingPanelRef}
        style={{
          position: 'fixed', top: '-100px', left: '-150px', width: '300px', pointerEvents: 'none', zIndex: 999,
          background: 'rgba(15, 26, 20, 0.6)', backdropFilter: 'blur(15px)', // Kaca super tebel
          border: '1px solid rgba(212, 175, 55, 0.3)', borderRadius: '12px', padding: '2rem',
          boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 0 20px rgba(212,175,55,0.05)',
          opacity: 0, transform: 'scale(0.8)',
          transformOrigin: 'center center'
        }}
      >
        <p style={{ color: 'var(--text-light)', opacity: 0.5, fontSize: '0.7rem', letterSpacing: '0.2em', marginBottom: '1rem' }}>
          TECH STACK //
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {activeIndex !== null && arsenal[activeIndex].techs.map((tech, i) => (
            <span 
              key={i} 
              ref={el => pillRefs.current[i] = el}
              style={{
                background: 'var(--gold-accent)', color: 'var(--bg-dark-green)',
                padding: '6px 14px', borderRadius: '50px', fontSize: '0.75rem', 
                fontWeight: 600, letterSpacing: '0.05em'
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: '1400px', padding: '0 5vw', margin: '0 auto' }}>
        
        <p style={{ color: 'var(--gold-accent)', letterSpacing: '0.3em', fontSize: '0.8rem', marginBottom: '4rem' }}>
          02 // THE ARSENAL
        </p>

        {/* --- MASSIVE KINETIC TYPOGRAPHY LIST --- */}
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          {arsenal.map((item, i) => (
            <div 
              key={i}
              style={{ overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div 
                ref={addToRefs}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(null)}
                style={{ 
                  display: 'flex', alignItems: 'center', padding: '3rem 0', cursor: 'crosshair',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  opacity: activeIndex === null ? 1 : activeIndex === i ? 1 : 0.2, // Redupin yang gak dihover
                  transform: activeIndex === i ? 'translateX(2vw)' : 'translateX(0)', // Geser dikit pas dihover
                }}
              >
                {/* Nomer Berjalan (01, 02) */}
                <span style={{ 
                  fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: activeIndex === i ? 'var(--gold-accent)' : 'rgba(255,255,255,0.2)', 
                  fontWeight: 200, marginRight: '4vw', transition: 'color 0.4s' 
                }}>
                  {item.id}
                </span>

                {/* Judul Raksasa */}
                <h2 style={{ 
                  fontSize: 'clamp(3rem, 7vw, 8rem)', // Ukuran SUPER GEDE
                  margin: 0, fontWeight: 200, lineHeight: 0.9,
                  color: activeIndex === i ? 'var(--gold-accent)' : 'var(--text-light)',
                  WebkitTextStroke: activeIndex === i ? 'none' : '1px rgba(255,255,255,0.3)', // Efek outline kosong kalau gak dihover
                  color: activeIndex === i ? 'var(--gold-accent)' : 'transparent', // Transparan by default
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  textShadow: activeIndex === i ? '0 0 40px rgba(212,175,55,0.4)' : 'none'
                }}>
                  {item.category}
                </h2>

                {/* Deskripsi (Kelihatan di desktop) */}
                <span style={{ 
                  marginLeft: 'auto', maxWidth: '250px', textAlign: 'right', fontSize: '0.9rem',
                  color: 'var(--text-light)', opacity: activeIndex === i ? 0.8 : 0, 
                  transform: activeIndex === i ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                  display: 'none', '@media (min-width: 1024px)': { display: 'block' } // Fallback inline for visibility
                }}>
                  {item.desc}
                </span>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}