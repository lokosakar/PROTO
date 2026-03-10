'use client';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function AboutSection() {
  const sectionRef = useRef(null);
  const textContainerRef = useRef(null);
  const floatingCardRef1 = useRef(null);
  const floatingCardRef2 = useRef(null);
  const lineRef = useRef(null);

  const statement = "I architect immersive digital environments. By merging structured logic with interactive 3D modeling, I build web experiences that don't just function—they breathe.";
  const words = statement.split(" ");

  const wordRefs = useRef([]);
  const addToRefs = (el) => {
    if (el && !wordRefs.current.includes(el)) {
      wordRefs.current.push(el);
    }
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // 1. LIQUID TEXT SCRUBBING (Super Natural)
    // Kita set kondisi awal langsung dari GSAP biar bersih
    gsap.set(wordRefs.current, { opacity: 0.15, color: '#F2F2F2' });

    gsap.to(wordRefs.current, {
      opacity: 1,
      color: '#D4AF37', // Berubah jadi gold
      stagger: 0.5, // Angka stagger digedein biar transisinya saling numpuk (overlap)
      ease: 'power2.inOut', // Ease inOut bikin nyalanya smooth, gak ngagetin
      scrollTrigger: {
        trigger: textContainerRef.current,
        start: 'top 75%',
        end: 'bottom 45%',
        scrub: 1.2, // Kasih delay dikit biar berasa "liquid"
      }
    });

    // 2. PARALLAX FLOATING CARDS (Elemen kaca melayang beda kecepatan)
    gsap.to(floatingCardRef1.current, {
      y: -120, 
      rotation: 5,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      }
    });

    gsap.to(floatingCardRef2.current, {
      y: 80, 
      rotation: -8,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2,
      }
    });

    // 3. ANIMATED GOLD LINE BORDER
    gsap.fromTo(lineRef.current,
      { height: '0%' },
      {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 40%',
          scrub: true,
        }
      }
    );

  }, []);

  // Magnetic Hover Effect untuk floating cards
  const handleMagneticHover = (e, ref) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    
    gsap.to(el, { x, y, duration: 0.6, ease: 'power3.out' });
  };

  const handleMagneticLeave = (ref) => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
  };

  return (
    <section 
      ref={sectionRef} 
      style={{ 
        position: 'relative',
        background: 'transparent', 
        padding: '15rem 0', 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center',
        zIndex: 10
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5vw', display: 'flex', gap: '4rem', position: 'relative', width: '100%' }}>
        
        {/* Animated Accent Line di kiri */}
        <div style={{ width: '2px', background: 'rgba(255,255,255,0.05)', position: 'relative', flexShrink: 0 }}>
          <div ref={lineRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', background: 'var(--gold-accent)', boxShadow: '0 0 15px rgba(212,175,55,0.5)' }} />
        </div>

        {/* Content Area */}
        <div style={{ position: 'relative', flex: 1 }}>
          
          <p style={{ color: 'var(--text-light)', opacity: 0.5, letterSpacing: '0.3em', fontSize: '0.8rem', marginBottom: '2rem' }}>
            01 // THE ARCHITECT
          </p>

          {/* Text Scrubbing Container - Sekarang pakai layout natural! */}
          <div ref={textContainerRef} style={{ maxWidth: '950px' }}>
            <h2 style={{ 
              fontSize: 'clamp(2.5rem, 4.5vw, 4rem)', 
              fontWeight: 300, 
              lineHeight: 1.3, // Line height digedein dikit biar lega
              margin: 0,
              color: 'var(--text-light)' // Fallback color
            }}>
              {words.map((word, i) => (
                // PENTING: Jangan pakai inline-block, biarin inline biasa + spasi natural
                <span key={i} ref={addToRefs} style={{ display: 'inline' }}>
                  {word}{' '}
                </span>
              ))}
            </h2>
          </div>

          {/* Floating Parallax Card 1 */}
          <div 
            ref={floatingCardRef1}
            onMouseMove={(e) => handleMagneticHover(e, floatingCardRef1)}
            onMouseLeave={() => handleMagneticLeave(floatingCardRef1)}
            style={{
              position: 'absolute',
              top: '-40px',
              right: '5%',
              background: 'rgba(31, 111, 84, 0.1)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(212, 175, 55, 0.15)',
              padding: '1.2rem 2rem',
              color: 'var(--gold-accent)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              pointerEvents: 'auto',
              cursor: 'pointer',
              boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
              zIndex: -1,
              transition: 'border-color 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.5)'}
          >
            ✦ LOGIC SYSTEMS
          </div>

          {/* Floating Parallax Card 2 */}
          <div 
            ref={floatingCardRef2}
            onMouseMove={(e) => handleMagneticHover(e, floatingCardRef2)}
            onMouseLeave={() => handleMagneticLeave(floatingCardRef2)}
            style={{
              position: 'absolute',
              bottom: '-80px',
              left: '15%',
              background: 'rgba(15, 26, 20, 0.7)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '1rem 1.5rem',
              color: 'var(--text-light)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              pointerEvents: 'auto',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'border-color 0.3s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.4)'}
          >
            <div style={{ width: '6px', height: '6px', background: 'var(--gold-accent)', borderRadius: '50%', boxShadow: '0 0 8px var(--gold-accent)' }} />
            3D ENVIRONMENT
          </div>

        </div>
      </div>
    </section>
  );
}