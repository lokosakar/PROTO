'use client';
import { useEffect, useRef } from 'react';
import { 
  Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, PointLight,
  MeshBuilder, StandardMaterial, Color3, GlowLayer 
} from '@babylonjs/core';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function BabylonScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // 1. SETUP ENGINE & SCENE
    const engine = new Engine(canvasRef.current, true, { preserveDrawingBuffer: true, stencil: true, antialias: true });
    const scene = new Scene(engine);
    scene.clearColor = Color3.FromHexString("#0F1A14"); // Background utama

    // 2. CAMERA SETUP
    const camera = new ArcRotateCamera("camera", Math.PI / 2, Math.PI / 2.5, 25, Vector3.Zero(), scene);
    
    // 3. LIGHTING (Base + Interactive)
    const ambientLight = new HemisphericLight("ambientLight", new Vector3(0, 1, 0), scene);
    ambientLight.intensity = 0.2; // Gelap, biar light dari mouse makin kelihatan

    // Cahaya Emas yang bakal ngikutin mouse lu (Black Magic)
    const mouseLight = new PointLight("mouseLight", new Vector3(0, 0, -10), scene);
    mouseLight.diffuse = Color3.FromHexString("#D4AF37");
    mouseLight.intensity = 1.5;

    // ==========================================
    // 4. MESH ARCHITECTURE (3 Lapis Dimensi)
    // ==========================================
    
    // Lapis 1: OUTER SHELL (Bola Kawat Hijau)
    const outerSphere = MeshBuilder.CreateIcoSphere("outer", { radius: 9, subdivisions: 4 }, scene);
    const outerMat = new StandardMaterial("outerMat", scene);
    outerMat.diffuseColor = Color3.FromHexString("#1F6F54");
    outerMat.emissiveColor = Color3.FromHexString("#1F6F54");
    outerMat.wireframe = true;
    outerMat.alpha = 0.08; 
    outerMat.transparencyMode = 2; 
    outerSphere.material = outerMat;

    // Lapis 2: MIDDLE ORBIT (Cincin Torus Penyeimbang)
    const midOrbit = MeshBuilder.CreateTorus("midOrbit", { diameter: 14, thickness: 0.05, tessellation: 64 }, scene);
    const midMat = new StandardMaterial("midMat", scene);
    midMat.emissiveColor = Color3.FromHexString("#D4AF37");
    midMat.alpha = 0.3;
    midMat.transparencyMode = 2;
    midOrbit.material = midMat;

    // Lapis 3: THE CORE (Inti Solid Emas yang Berdetak)
    const innerCore = MeshBuilder.CreateIcoSphere("inner", { radius: 2.5, subdivisions: 2 }, scene);
    const innerMat = new StandardMaterial("innerMat", scene);
    innerMat.diffuseColor = Color3.FromHexString("#16241C"); // Hitam/hijau gelap
    innerMat.emissiveColor = Color3.FromHexString("#D4AF37"); // Nyala Emas
    innerMat.wireframe = true;
    innerMat.alpha = 0.6;
    innerMat.transparencyMode = 2;
    innerCore.material = innerMat;

    // Efek Glow Mahal
    const gl = new GlowLayer("glow", scene);
    gl.intensity = 0.4; 

    // ==========================================
    // 5. ANIMATION & INTERACTION LOOP
    // ==========================================
    let mouseX = 0;
    let mouseY = 0;
    let targetLightX = 0;
    let targetLightY = 0;
    let time = 0; 

    const handleMouseMove = (e) => {
      // Dapet posisi dari -1 sampe 1
      mouseX = ((e.clientX / window.innerWidth) * 2 - 1);
      mouseY = (-(e.clientY / window.innerHeight) * 2 + 1);
      
      // Hitung target 3D buat lampu (dikali 15 biar lampunya jalan agak jauh di layar)
      targetLightX = mouseX * 15;
      targetLightY = mouseY * 10;
    };
    window.addEventListener('mousemove', handleMouseMove);

    engine.runRenderLoop(() => {
      scene.render();
      time += 0.015; 

      // Breathing Animation di Core (Skala mengecil/membesar pelan)
      const pulse = 1 + Math.sin(time * 2) * 0.05;
      innerCore.scaling = new Vector3(pulse, pulse, pulse);

      // Counter-Rotation (Muter berlawanan arah buat efek hipnotis)
      outerSphere.rotation.y += 0.0005;
      outerSphere.rotation.x += 0.0002;
      
      midOrbit.rotation.x -= 0.001;
      midOrbit.rotation.z += 0.0005;

      innerCore.rotation.y -= 0.002; // Core muter lebih cepet dan kebalikannya
      innerCore.rotation.x -= 0.001;

      // Smooth Physics: Lampu ngikutin kursor & Camera Parallax
      mouseLight.position.x += (targetLightX - mouseLight.position.x) * 0.05;
      mouseLight.position.y += (targetLightY - mouseLight.position.y) * 0.05;
      
      camera.alpha += (mouseX * 0.15 + Math.PI / 2 - camera.alpha) * 0.05;
      camera.beta += (mouseY * 0.15 + Math.PI / 2.5 - camera.beta) * 0.05;
    });

    window.addEventListener("resize", () => engine.resize());

    // ==========================================
    // 6. GSAP SCROLL ORBIT TRIGGER
    // ==========================================
    gsap.registerPlugin(ScrollTrigger);
    
    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.5,
      onUpdate: (self) => {
        // Objek muter dramatis pas di-scroll
        outerSphere.rotation.z = self.progress * Math.PI;
        innerCore.rotation.z = -(self.progress * Math.PI * 2);

        // Kamera Nge-Orbit (Muter ke atas & ngezoom masuk pelan-pelan)
        gsap.to(camera, {
          radius: 25 - (self.progress * 10), // Nge-zoom masuk dari 25 ke 15
          beta: Math.PI / 2.5 - (self.progress * 0.5), // Kamera naik dikit
          duration: 0.5,
          ease: "power2.out"
        });
      }
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      engine.dispose();
      window.removeEventListener("resize", () => engine.resize());
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      style={{ 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        width: '100vw', 
        height: '100vh', 
        zIndex: 1, 
        pointerEvents: 'none' // Wajib! Biar web lu tetep bisa di-klik & scroll
      }} 
    />
  );
}