import React, { useEffect, useState } from 'react';

interface SymbolParticle {
  id: number;
  char: string;
  left: number; // percentage
  size: number;
  rotation: number;
  color: string;
  opacity: number;
  animationDuration: number;
  delay: number;
}

const CHARS = ['ゴ', 'ド', 'バ', 'ズ', 'ギュ', 'ドン', 'オ', 'ラ'];
const COLORS = ['#a855f7', '#ec4899', '#eab308', '#06b6d4', '#ef4444'];

const MenacingEffect: React.FC = () => {
  const [particles, setParticles] = useState<SymbolParticle[]>([]);

  useEffect(() => {
    // Generate static particle data on mount
    const count = 25; // Number of floating symbols
    const newParticles: SymbolParticle[] = [];
    
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        char: CHARS[Math.floor(Math.random() * CHARS.length)],
        left: Math.random() * 100,
        size: Math.random() * 4 + 2, // 2rem to 6rem
        rotation: Math.random() * 60 - 30, // -30 to 30 degrees
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        opacity: Math.random() * 0.15 + 0.05, // 0.05 to 0.2 opacity
        animationDuration: Math.random() * 10 + 15, // 15s to 25s
        delay: Math.random() * -25 // Start at different times
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute font-black font-jojo"
          style={{
            left: `${p.left}%`,
            bottom: '-10%', // Start below view
            fontSize: `${p.size}rem`,
            color: p.color,
            // Use CSS custom properties to pass random values to keyframes if needed, 
            // but direct properties work well with the defined keyframe
            ['--rot' as any]: `${p.rotation}deg`,
            ['--opacity' as any]: p.opacity,
            animation: `float-up ${p.animationDuration}s linear infinite`,
            animationDelay: `${p.delay}s`,
            textShadow: '0 0 10px rgba(0,0,0,0.5)'
          }}
        >
          {p.char}
        </div>
      ))}
    </div>
  );
};

export default MenacingEffect;