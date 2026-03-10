'use client';
import { useEffect } from 'react';
import { initSmoothScrolling } from './lib/lenis';
import CustomCursor from './components/CustomCursor'; // <-- Import ini
import BabylonScene from './components/BabylonScene';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechSection from './components/TechSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function Home() {
  useEffect(() => {
    const lenis = initSmoothScrolling();
    return () => lenis.destroy();
  }, []);

  return (
    <main style={{ position: 'relative', cursor: 'none' }}>
      {/* Panggil Cursor di Sini */}
      <CustomCursor />
      
      <BabylonScene />
      
      <div style={{ position: 'relative', zIndex: 10 }}>
        <HeroSection />
        <AboutSection />
        <TechSection />
        <ProjectsSection />
        <ContactSection />
      </div>
    </main>
  );
}