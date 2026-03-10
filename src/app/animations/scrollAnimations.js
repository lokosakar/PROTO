import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export const initHeroAnimations = (heroRef, titleRef) => {
  // Animasi awal pas web baru dibuka (Fade in & slight upward)
  gsap.fromTo(titleRef.current, 
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 0.2 }
  );

  // Animasi saat di-scroll (Fade out & scale up)
  gsap.to(titleRef.current, {
    scale: 1.1,
    opacity: 0,
    y: -50,
    ease: 'none',
    scrollTrigger: {
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    }
  });
};

export const initAboutAnimations = (aboutRef, textRefs) => {
  // Stagger reveal yang lebih smooth
  gsap.fromTo(textRefs, 
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.3, // Jeda antar teks
      duration: 1.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: aboutRef.current,
        start: 'top 75%', // Mulai lebih awal sebelum masuk tengah layar
      }
    }
  );
};

export const initProjectAnimations = (projectsRef, cardsRef) => {
  gsap.fromTo(cardsRef,
    { opacity: 0, y: 50 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: projectsRef.current,
        start: 'top 80%',
      }
    }
  );
};