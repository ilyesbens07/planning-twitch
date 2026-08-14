'use client';

import { useEffect, useState } from 'react';

export default function Background() {
  const [mousePosition, setMousePosition] = useState({ x: -1000, y: -1000 });
  const [sysData, setSysData] = useState("0x0000");

  useEffect(() => {
    // Suit la souris
    const updateMousePosition = (ev: MouseEvent) => {
      setMousePosition({ x: ev.clientX, y: ev.clientY });
    };
    
    // Génère des fausses données dynamiques pour le côté "Wow"
    const interval = setInterval(() => {
      setSysData("0x" + Math.floor(Math.random()*16777215).toString(16).toUpperCase());
    }, 1500);

    window.addEventListener('mousemove', updateMousePosition);
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] bg-[#020204] overflow-hidden select-none">
      
      {/* 1. L'IMAGE DE FOND (Lien réparé !) */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20 transition-opacity duration-1000 grayscale-[30%]"
        style={{
          // J'ai mis un lien direct et stable vers une ruelle cyberpunk sombre
          backgroundImage: 'url("https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop")',
        }}
      />
      
      <div className="absolute inset-0 bg-[#030305] opacity-85" />

      {/* --- HUD : ENREGISTREMENT HAUT GAUCHE --- */}
      <div className="absolute top-8 left-8 z-0 flex items-center gap-3 pointer-events-none">
        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_red]" />
        <span className="text-xs font-mono tracking-widest text-red-500 opacity-60">
          SYS.REC // ON
        </span>
      </div>

      {/* --- HUD : DONNÉES DYNAMIQUES HAUT DROIT --- */}
      <div className="absolute top-8 right-8 z-0 flex flex-col items-end pointer-events-none">
        <span className="text-[10px] font-mono tracking-widest text-cyan-500 opacity-40">
          MEM_ALLOC: {sysData}
        </span>
        <span className="text-[10px] font-mono tracking-widest text-gray-500 opacity-30 mt-1">
          X: {mousePosition.x} Y: {mousePosition.y}
        </span>
      </div>

      {/* --- HUD : AVERTISSEMENT BAS GAUCHE --- */}
      <div className="absolute bottom-8 left-8 z-0 pointer-events-none border-l-2 border-red-500/30 pl-2">
        <p className="text-[9px] font-mono text-white opacity-20 tracking-[0.3em] uppercase">
          PROTOCOL: SHADOW_INIT
        </p>
        <p className="text-[9px] font-mono text-white opacity-10 tracking-widest uppercase mt-1">
          UNAUTHORIZED ACCESS LOGGED
        </p>
      </div>

      {/* --- HUD : CROSSHAIR AUTOUR DE LA SOURIS --- */}
      <div 
        className="absolute pointer-events-none w-12 h-12 border border-cyan-500/20 rounded-full transition-transform duration-75 ease-out flex items-center justify-center"
        style={{
          transform: `translate(${mousePosition.x - 24}px, ${mousePosition.y - 24}px)`,
        }}
      >
        <div className="w-1 h-1 bg-cyan-400/50 rounded-full" />
      </div>

      {/* 3. LA LAMPE TORCHE (Hyper tamisée) */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-all duration-75"
        style={{
          background: `radial-gradient(350px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 210, 255, 0.05), transparent 70%)`
        }}
      />
      
      {/* 4. L'ORBE NÉON ROUGE (Suivi doux) */}
      <div 
        className="absolute rounded-full pointer-events-none ease-out transition-all duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(255,0,60,0.12) 0%, rgba(0,210,255,0) 60%)',
          width: '300px',
          height: '300px',
          filter: 'blur(60px)',
          transform: `translate(${mousePosition.x - 150}px, ${mousePosition.y - 150}px)`,
        }}
      />
      
      {/* 5. GRILLE CYBERPUNK SUBTILE */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
}