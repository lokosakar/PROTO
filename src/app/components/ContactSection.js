'use client';
import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function ContactSection() {
  const sectionRef = useRef(null);
  const leftLineRef = useRef(null);
  const rightLineRef = useRef(null);
  const contentRef = useRef(null);
  const sparksRef = useRef(null);
  const formBoxRef = useRef(null);
  const canvasRef = useRef(null);
  const btnRef = useRef(null);
  
  const [time, setTime] = useState("");
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sysLog, setSysLog] = useState("AWAITING_INPUT...");

  const handleInputChange = (e, field) => {
    setFormState({ ...formState, [field]: e.target.value });
    const logs = ["DATA_STREAM_ACTIVE", "ENCRYPTING_PACKETS...", "ESTABLISHING_UPLINK", "KEYSTROKE_DETECTED"];
    setSysLog(logs[Math.floor(Math.random() * logs.length)]);
  };

  const socials = [
    { name: 'EMAIL', link: 'mailto:hello@lionelliauw.com' },
    { name: 'LINKEDIN', link: 'https://linkedin.com/' },
    { name: 'GITHUB', link: 'https://github.com/' },
    { name: 'TWITTER', link: 'https://twitter.com/' }
  ];

  // ==========================================
  // 1. CANVAS PARTICLE NETWORK
  // ==========================================
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      // Ambil tinggi dari section parent biar gak kepotong
      canvas.height = sectionRef.current ? sectionRef.current.offsetHeight : window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    
    // Panggil sekali dengan sedikit delay buat mastiin DOM udah render
    setTimeout(resizeCanvas, 100);

    let mouse = { x: null, y: null, radius: 150 };
    const handleMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouse);

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= (dx / distance) * force * 2;
          this.y -= (dy / distance) * force * 2;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(212, 175, 55, 0.3)'; 
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const numberOfParticles = (canvas.width * canvas.height) / 18000; 
      for (let i = 0; i < numberOfParticles; i++) particles.push(new Particle());
    };
    initParticles();

    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        for (let j = i; j < particles.length; j++) {
          let dx = particles[i].x - particles[j].x;
          let dy = particles[i].y - particles[j].y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(212, 175, 55, ${0.1 - distance/1000})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // ==========================================
  // 2. GSAP ANIMATIONS & LOGIC
  // ==========================================
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const timer = setInterval(() => {
      const date = new Date();
      setTime(date.toLocaleTimeString('en-US', { timeZone: 'Asia/Jakarta', hour12: false }) + ' WIB');
    }, 1000);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 50%', 
      }
    });

    tl.fromTo([leftLineRef.current, rightLineRef.current],
      { height: '0%', opacity: 0 },
      { height: '100%', opacity: 1, duration: 1, ease: 'expo.inOut' }
    )
    .addLabel('split')
    .to(leftLineRef.current, { x: '-50vw', opacity: 0, duration: 1.5, ease: 'power4.inOut' }, 'split')
    .to(rightLineRef.current, { x: '50vw', opacity: 0, duration: 1.5, ease: 'power4.inOut' }, 'split')
    
    .to(sparksRef.current.children, {
      x: () => gsap.utils.random(-800, 800),
      y: () => gsap.utils.random(-500, 500),
      scale: () => gsap.utils.random(0.5, 3),
      opacity: () => gsap.utils.random(0.5, 1),
      duration: 1.5,
      ease: 'expo.out',
    }, 'split')
    .to(sparksRef.current.children, { opacity: 0, duration: 0.8 }, 'split+=0.5')

    .fromTo(contentRef.current,
      { opacity: 0, scale: 0.95, filter: 'blur(20px)' },
      { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.5, ease: 'expo.out' },
      'split+=0.3'
    );

    return () => clearInterval(timer);
  }, []);

  const handleFormMouseMove = (e) => {
    if (!formBoxRef.current) return;
    const rect = formBoxRef.current.getBoundingClientRect();
    const xPos = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yPos = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(formBoxRef.current, {
      rotateY: xPos * 4, // Dikurangin dikit biar gak terlalu ekstrem di layar kecil
      rotateX: yPos * -4,
      duration: 0.8,
      ease: 'power3.out',
      transformPerspective: 1200
    });
  };
  const handleFormMouseLeave = () => {
    gsap.to(formBoxRef.current, { rotateY: 0, rotateX: 0, duration: 1.5, ease: 'elastic.out(1, 0.4)' });
  };

  const scrambleText = (e, originalText) => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*";
    let iter = 0;
    const interval = setInterval(() => {
      e.target.innerText = originalText.split("").map((letter, idx) => {
        if (idx < iter) return originalText[idx];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join("");
      if (iter >= originalText.length) clearInterval(interval);
      iter += 1 / 2; 
    }, 30);
  };

  const inputContainerStyle = { position: 'relative', marginBottom: '2.5rem' }; // Margin diperkecil
  const customInputStyle = {
    width: '100%', background: 'transparent', color: '#F2F2F2', border: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.15)', padding: '10px 0', fontSize: '1rem',
    outline: 'none', transition: 'border-color 0.4s ease', zIndex: 2, position: 'relative'
  };
  const labelStyle = (isActive) => ({
    position: 'absolute', left: 0, top: isActive ? '-18px' : '10px',
    fontSize: isActive ? '0.65rem' : '0.9rem', color: isActive ? 'var(--gold-accent)' : 'rgba(255,255,255,0.4)',
    letterSpacing: '0.1em', transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)', pointerEvents: 'none', zIndex: 1
  });

  return (
    <section 
      ref={sectionRef} 
      style={{ 
        background: '#0F1A14', 
        zIndex: 11, 
        minHeight: '100vh', 
        position: 'relative', 
        display: 'flex', 
        flexDirection: 'column', 
        // HAPUS justifyContent: 'center' biar gak memotong layout kalau layar sempit
        paddingTop: '8rem', // Kasih ruang napas dari atas
        overflowX: 'hidden' // Cuma protect sumbu X dari spark, Y dibiarin free
      }}
    >
      <canvas 
        ref={canvasRef} 
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }} 
      />

      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100vw', textAlign: 'center', zIndex: 0, pointerEvents: 'none' }}>
        <h1 style={{ fontSize: '20vw', margin: 0, color: 'rgba(255,255,255,0.02)', whiteSpace: 'nowrap', fontWeight: 900 }}>
          COLLABORATE
        </h1>
      </div>

      <div ref={leftLineRef} style={{ position: 'absolute', top: 0, left: '50%', width: '2px', height: '100%', background: 'var(--gold-accent)', boxShadow: '0 0 15px var(--gold-accent)', zIndex: 12, transform: 'translateX(-1px)' }} />
      <div ref={rightLineRef} style={{ position: 'absolute', top: 0, left: '50%', width: '2px', height: '100%', background: 'var(--gold-accent)', boxShadow: '0 0 15px var(--gold-accent)', zIndex: 12, transform: 'translateX(1px)' }} />
      <div ref={sparksRef} style={{ position: 'absolute', top: '50%', left: '50%', zIndex: 13, pointerEvents: 'none' }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <div key={i} style={{
            position: 'absolute', width: '4px', height: '4px', background: 'var(--gold-accent)', borderRadius: '50%',
            boxShadow: '0 0 15px 2px rgba(212, 175, 55, 0.9)', opacity: 0, top: 0, left: 0
          }} />
        ))}
      </div>

      <div 
        ref={contentRef} 
        style={{ 
          width: '100%', maxWidth: '1300px', padding: '0 5vw', margin: '0 auto', zIndex: 10, position: 'relative', flex: 1
        }}
      >
        <style>{`
          .dewa-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 4rem;
            align-items: center;
          }
          @media(min-width: 1024px) {
            .dewa-grid {
              grid-template-columns: 1fr 1fr;
              gap: 5rem; /* Gap diperkecil biar masuk 100% zoom */
            }
          }
          .god-input:focus { border-bottom: 1px solid var(--gold-accent) !important; }
          .god-input:hover { border-bottom: 1px solid rgba(255,255,255,0.4); }
          @keyframes pulse { 0% { opacity: 1; box-shadow: 0 0 15px var(--primary-green); } 50% { opacity: 0.2; box-shadow: 0 0 0px var(--primary-green); } 100% { opacity: 1; box-shadow: 0 0 15px var(--primary-green); } }
        `}</style>

        <div className="dewa-grid">
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Font H2 dikecilin clamp-nya biar aman di laptop */}
            <h2 style={{ fontSize: 'clamp(3.5rem, 6vw, 6rem)', fontWeight: 200, margin: '0 0 2rem 0', color: 'var(--text-light)', lineHeight: 0.95, letterSpacing: '-0.03em' }}>
              Let's <br/>
              <span style={{ color: 'var(--gold-accent)', fontStyle: 'italic', position: 'relative' }}>
                Build.
                <span style={{ position: 'absolute', bottom: '15%', right: '-20px', width: '12px', height: '12px', background: 'var(--gold-accent)', borderRadius: '50%' }} />
              </span>
            </h2>

            <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '4px', marginBottom: '2.5rem', width: 'fit-content' }}>
              <p style={{ color: 'var(--primary-green)', fontSize: '0.65rem', fontFamily: 'monospace', margin: 0, letterSpacing: '0.1em' }}>
                {">"} SYS.LOG: {sysLog} <span style={{ animation: 'pulse 1s infinite' }}>_</span>
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', letterSpacing: '0.2em', margin: '0 0 8px 0' }}>STATUS</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary-green)', animation: 'pulse 2s infinite' }} />
                  <span style={{ color: 'var(--text-light)', fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 500 }}>AVAILABLE</span>
                </div>
              </div>
              <div>
                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', letterSpacing: '0.2em', margin: '0 0 8px 0' }}>LOCAL TIME (JKT)</p>
                <span style={{ color: 'var(--text-light)', fontSize: '0.75rem', letterSpacing: '0.1em', fontFamily: 'monospace' }}>{time || "SYNCING..."}</span>
              </div>
            </div>

            <div>
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.6rem', letterSpacing: '0.2em', margin: '0 0 1rem 0' }}>CONNECTIONS</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
                {socials.map((soc, i) => (
                  <a 
                    key={i} href={soc.link} target="_blank" rel="noopener noreferrer"
                    onMouseEnter={(e) => scrambleText(e, soc.name)}
                    style={{ 
                      color: 'var(--text-light)', fontSize: '0.9rem', textDecoration: 'none', fontWeight: 300,
                      letterSpacing: '0.1em', transition: 'color 0.3s', position: 'relative'
                    }}
                    onMouseOver={(e) => e.target.style.color = 'var(--gold-accent)'}
                    onMouseOut={(e) => e.target.style.color = 'var(--text-light)'}
                  >
                    {soc.name}
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div style={{ perspective: '1500px' }}>
            <div 
              ref={formBoxRef}
              onMouseMove={handleFormMouseMove}
              onMouseLeave={handleFormMouseLeave}
              style={{ 
                width: '100%', padding: '3rem 2.5rem', // Padding form dikecilin dikit
                background: 'linear-gradient(145deg, rgba(22, 36, 28, 0.4) 0%, rgba(15, 26, 20, 0.9) 100%)',
                border: '1px solid rgba(212, 175, 55, 0.15)', borderRadius: '12px',
                boxShadow: '0 40px 80px rgba(0,0,0,0.6), inset 0 0 30px rgba(212, 175, 55, 0.05)',
                backdropFilter: 'blur(30px)', transformOrigin: 'center center'
              }}
            >
              <form onSubmit={(e) => e.preventDefault()}>
                
                <div style={inputContainerStyle}>
                  <label style={labelStyle(formState.name.length > 0)}>WHAT'S YOUR NAME?</label>
                  <input 
                    type="text" className="god-input" style={customInputStyle}
                    value={formState.name} onChange={(e) => handleInputChange(e, 'name')}
                  />
                </div>

                <div style={inputContainerStyle}>
                  <label style={labelStyle(formState.email.length > 0)}>YOUR EMAIL ADDRESS</label>
                  <input 
                    type="email" className="god-input" style={customInputStyle}
                    value={formState.email} onChange={(e) => handleInputChange(e, 'email')}
                  />
                </div>

                <div style={{ ...inputContainerStyle, marginBottom: '2rem' }}>
                  <label style={labelStyle(formState.message.length > 0)}>TELL ME ABOUT YOUR PROJECT</label>
                  <textarea 
                    rows={2} className="god-input" style={{...customInputStyle, resize: 'none'}} // Rows diturunin jadi 2
                    value={formState.message} onChange={(e) => handleInputChange(e, 'message')}
                  />
                </div>

                <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
                    *SECURE CONNECTION
                  </span>
                  <button 
                    ref={btnRef}
                    style={{
                      background: 'var(--gold-accent)', color: 'var(--bg-dark-green)', border: 'none',
                      borderRadius: '50px', padding: '12px 30px', fontSize: '0.8rem', fontWeight: 600,
                      letterSpacing: '0.15em', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                      transition: 'transform 0.3s, box-shadow 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 10px 25px rgba(212,175,55,0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    SEND INQUIRY <span>↗</span>
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div style={{ width: '100%', borderTop: '1px solid rgba(255,255,255,0.05)', padding: '2rem 5vw', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10, background: 'rgba(15,26,20,0.8)', backdropFilter: 'blur(10px)', marginTop: 'auto' }}>
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
          © {new Date().getFullYear()} LIONEL LIAUW.
        </span>
        <span 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ color: 'var(--gold-accent)', fontSize: '0.7rem', letterSpacing: '0.2em', cursor: 'pointer', fontWeight: 600, transition: 'opacity 0.3s' }}
          onMouseOver={(e) => e.target.style.opacity = 0.6}
          onMouseOut={(e) => e.target.style.opacity = 1}
        >
          BACK TO TOP ↑
        </span>
      </div>

    </section>
  );
}