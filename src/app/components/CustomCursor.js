'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    // Sembunyiin cursor bawaan Windows/Mac di desktop
    document.body.style.cursor = 'none';

    const cursor = cursorRef.current;
    
    // quickTo jauh lebih enteng daripada .to() buat animasi ngikutin mouse
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

    const moveCursor = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const addHover = () => gsap.to(cursor, { scale: 1.8, backgroundColor: 'rgba(212, 175, 55, 0.1)', duration: 0.3 });
    const removeHover = () => gsap.to(cursor, { scale: 1, backgroundColor: 'transparent', duration: 0.3 });

    window.addEventListener('mousemove', moveCursor);

    // Bikin cursor membesar pas ngelewatin elemen yang bisa diklik
    const interactables = document.querySelectorAll('button, a, input, textarea, .ant-card');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
      el.style.cursor = 'none'; // Matiin cursor tangan bawaan
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.style.cursor = 'auto';
      interactables.forEach(el => {
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
    };
  }, []);

  return (
    <div ref={cursorRef} style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '20px', height: '20px',
      border: '1.5px solid var(--gold-accent)',
      borderRadius: '50%',
      pointerEvents: 'none', // Biar gak nutupin klik
      zIndex: 9999,
      transform: 'translate(-50%, -50%)',
      boxShadow: '0 0 10px rgba(212, 175, 55, 0.4)',
      backdropFilter: 'invert(10%)', // Efek sinematik tipis
    }} />
  );
}