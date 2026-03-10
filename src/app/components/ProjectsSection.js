'use client';
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const projects = [
  {
    id: "01",
    title: "Soraandco",
    tag: "E-COMMERCE // 3D",
    desc: "Merging real-time rendering with immersive WebGL storytelling for modern retail.",
    image: "soraa.png", // Gambar lu sekarang bakal bersinar di sini
    linkName: "VISIT PORTAL ↗", 
    link: "https://soraandco.vercel.app/" 
  },
  {
    id: "02",
    title: "Data Logic Visualizer",
    tag: "LOGIC // AI",
    desc: "Complex data automation and AI-driven workflows visualization.",
    image: "https://images.unsplash.com/photo-1618172193763-c511dab00c5c?q=80&w=1200&auto=format&fit=crop",
    linkName: "VIEW SCRIPT ↗",
    link: "https://lionelliauw.com/project2"
  },
  {
    id: "03",
    title: "Roblox Spatial Map",
    tag: "GAME DEV // LUA",
    desc: "Interactive worlds design, lighting optimization, and level scripting.",
    image: "https://images.unsplash.com/photo-1618172193630-f565beee9461?q=80&w=1200&auto=format&fit=crop",
    linkName: "PLAY GAME ↗",
    link: "https://roblox.com/games/..."
  }
];

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const cursorBadgeRef = useRef(null);
  
  // State buat nyimpen teks tombol yang lagi di-hover
  const [hoverText, setHoverText] = useState("");

  const addToRefs = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // 1. STICKY STACKING EFFECT (Kartu kedorong ke dalem)
    cardsRef.current.forEach((card, i) => {
      if (i !== cardsRef.current.length - 1) {
        gsap.to(card, {
          scale: 0.92, 
          opacity: 0.5, 
          filter: 'blur(4px)', 
          y: '-5vh', // Agak naik dikit biar tumpukannya rapi
          scrollTrigger: {
            trigger: cardsRef.current[i + 1], 
            start: 'top 85%', 
            end: 'top 15%',
            scrub: true,
          }
        });
      }
    });

    // 2. MAGNETIC CURSOR BADGE (Ngikutin mouse super smooth)
    const badge = cursorBadgeRef.current;
    const xTo = gsap.quickTo(badge, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(badge, "y", { duration: 0.4, ease: "power3.out" });

    const moveBadge = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener('mousemove', moveBadge);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
      window.removeEventListener('mousemove', moveBadge);
    };
  }, []);

  // Fungsi Pas Mouse Masuk Area Gambar
  const handleImageEnter = (text) => {
    setHoverText(text);
    gsap.to(cursorBadgeRef.current, { 
      opacity: 1, 
      scale: 1, 
      duration: 0.4, 
      ease: "back.out(1.5)" 
    });
  };

  // Fungsi Pas Mouse Keluar Area Gambar
  const handleImageLeave = () => {
    gsap.to(cursorBadgeRef.current, { 
      opacity: 0, 
      scale: 0.5, 
      duration: 0.3, 
      ease: "power2.in" 
    });
  };

  return (
    <section 
      ref={sectionRef} 
      style={{ background: 'transparent', zIndex: 11, padding: '10rem 0 20rem 0', position: 'relative' }}
    >
      
      {/* --- MAGNETIC CURSOR BADGE --- */}
      {/* Ini elemen kasta dewa-nya, ngikutin mouse lu pas hover gambar */}
      <div 
        ref={cursorBadgeRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          pointerEvents: 'none', // Biar kliknya tembus ke link
          zIndex: 9999,
          opacity: 0,
          scale: 0.5,
          transform: 'translate(-50%, -50%)',
          background: 'var(--gold-accent)',
          padding: '12px 24px',
          borderRadius: '50px',
          color: 'var(--bg-dark-green)',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          boxShadow: '0 10px 20px rgba(212, 175, 55, 0.4)',
          whiteSpace: 'nowrap'
        }}
      >
        {hoverText}
      </div>

      <div style={{ width: '100%', maxWidth: '1200px', padding: '0 5vw', margin: '0 auto' }}>
        
        {/* Title Section */}
        <div style={{ marginBottom: '8rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <p style={{ color: 'var(--gold-accent)', letterSpacing: '0.3em', fontSize: '0.8rem', marginBottom: '1rem', fontWeight: 600 }}>
            03 // MASTERPIECES
          </p>
          <h2 style={{ fontSize: 'clamp(3.5rem, 7vw, 6rem)', margin: 0, fontWeight: 200, color: 'var(--text-light)', lineHeight: 1 }}>
            Selected <br/>
            <span style={{ color: 'transparent', WebkitTextStroke: '1px var(--gold-accent)', fontStyle: 'italic' }}>
              Works.
            </span>
          </h2>
        </div>

        {/* --- STICKY STACKING CARDS --- */}
        <div style={{ position: 'relative' }}>
          {projects.map((proj, i) => (
            <div 
              key={i}
              ref={addToRefs}
              className="sticky-project-card"
              style={{
                position: 'sticky',
                top: `calc(15vh + ${i * 30}px)`, 
                background: 'rgba(15, 26, 20, 0.85)', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '24px', // Ujungnya dibikin lebih melengkung modern
                padding: '1.5vw',
                marginBottom: '100vh', 
                boxShadow: '0 -30px 50px rgba(0,0,0,0.6)', 
                backdropFilter: 'blur(30px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                transformOrigin: 'top center',
                '@media (min-width: 1024px)': { flexDirection: 'row', alignItems: 'stretch' } 
              }}
            >
              
              {/* KIRI: Info Proyek (Lebar 35%) */}
              <div style={{ flex: '1 1 35%', padding: '3rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
                  <span style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.2)', fontWeight: 200 }}>
                    {proj.id}
                  </span>
                  <div style={{ width: '30px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
                  <span style={{ fontSize: '0.7rem', color: 'var(--gold-accent)', letterSpacing: '0.2em', fontWeight: 600 }}>
                    {proj.tag}
                  </span>
                </div>
                
                <h3 style={{ fontSize: 'clamp(2rem, 3.5vw, 3.5rem)', margin: '0 0 1.5rem 0', fontWeight: 300, color: 'var(--text-light)', lineHeight: 1.1 }}>
                  {proj.title}
                </h3>
                <p style={{ color: 'rgba(242, 242, 242, 0.6)', fontSize: '1rem', lineHeight: 1.7, fontWeight: 300, margin: 0 }}>
                  {proj.desc}
                </p>
              </div>

              {/* KANAN: Gambar Interaktif (Lebar 65%) */}
              <a 
                href={proj.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="project-image-link"
                onMouseEnter={() => handleImageEnter(proj.linkName)}
                onMouseLeave={handleImageLeave}
                style={{ 
                  flex: '1 1 65%', 
                  height: '550px', 
                  borderRadius: '16px',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'block',
                  cursor: 'none' // Matiin kursor bawaan biar diganti sama badge dewa kita
                }}
              >
                {/* Gambar Asli - SEKARANG FULL COLOR & BERSIH */}
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  style={{
                    width: '100%', height: '100%', objectFit: 'cover',
                    transition: 'transform 1s cubic-bezier(0.16, 1, 0.3, 1)',
                    filter: 'brightness(0.9)' // Cuma digelapin super dikit biar teks dkk nyala
                  }}
                />
                
                {/* CSS Buat Efek Zoom Halus */}
                <style>{`
                  @media (min-width: 1024px) {
                    .sticky-project-card { flex-direction: row !important; }
                  }
                  /* Pas dihover, gambar nge-zoom dikit banget, no filter aneh-aneh */
                  .project-image-link:hover img {
                    transform: scale(1.05);
                    filter: brightness(0.6); /* Agak gelap dikit biar warna web lu tetep keliatan tapi gak silau */
                  }
                  .project-image-link:hover {
                    box-shadow: inset 0 0 100px rgba(15, 26, 20, 0.8); /* Efek vignette (gelap di pinggir) */
                  }
                `}</style>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}