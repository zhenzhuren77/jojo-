import React, { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';

interface LandingScreenProps {
  onEnter: () => void;
}

const LandingScreen: React.FC<LandingScreenProps> = ({ onEnter }) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(onEnter, 800); // Wait for animation to finish
  };

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${isExiting ? 'pointer-events-none' : ''}`}>
      
      {/* Left Panel */}
      <div 
        className={`absolute inset-y-0 left-0 w-1/2 bg-neutral-900 border-r-4 border-yellow-400 z-10 transition-transform duration-700 ease-in-out ${isExiting ? '-translate-x-full' : 'translate-x-0'}`}
        style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '40px 40px', backgroundPosition: '0 0, 20px 20px' }}
      >
         <div className="absolute bottom-10 right-10 text-purple-600 font-jojo text-9xl opacity-20 select-none">ゴゴ</div>
      </div>

      {/* Right Panel */}
      <div 
        className={`absolute inset-y-0 right-0 w-1/2 bg-neutral-900 border-l-4 border-yellow-400 z-10 transition-transform duration-700 ease-in-out ${isExiting ? 'translate-x-full' : 'translate-x-0'}`}
        style={{ backgroundImage: 'linear-gradient(45deg, #1a1a2e 25%, transparent 25%, transparent 75%, #1a1a2e 75%, #1a1a2e), linear-gradient(45deg, #1a1a2e 25%, transparent 25%, transparent 75%, #1a1a2e 75%, #1a1a2e)', backgroundSize: '40px 40px', backgroundPosition: '0 0, 20px 20px' }}
      >
         <div className="absolute top-10 left-10 text-pink-600 font-jojo text-9xl opacity-20 select-none">ドド</div>
      </div>

      {/* Content */}
      <div className={`relative z-20 flex flex-col items-center transition-all duration-500 ${isExiting ? 'opacity-0 scale-150' : 'opacity-100 scale-100'}`}>
        <div className="mb-8 relative">
           <h1 className="font-jojo text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] transform -skew-x-12 tracking-wide text-center leading-tight">
              赈助人<br/>JOJO风格化
           </h1>
           <div className="absolute -top-12 -right-12 animate-bounce">
              <Zap size={64} className="text-purple-500 fill-purple-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
           </div>
        </div>

        <button 
          onClick={handleEnter}
          className="group relative px-12 py-4 bg-purple-600 overflow-hidden font-jojo text-4xl text-white tracking-widest shadow-[8px_8px_0px_0px_#fbbf24] hover:shadow-[4px_4px_0px_0px_#fbbf24] hover:translate-x-1 hover:translate-y-1 transition-all border-2 border-black"
        >
          <span className="relative z-10 flex items-center gap-4">
            开启觉醒 START <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </span>
          {/* Shine effect */}
          <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 group-hover:animate-[shine_1s_ease-in-out]"></div>
        </button>

        <p className="mt-8 text-neutral-500 font-mono text-xs tracking-[0.5em] uppercase">
             Design by Gemini 2.5 Flash
        </p>
      </div>
    </div>
  );
};

export default LandingScreen;
