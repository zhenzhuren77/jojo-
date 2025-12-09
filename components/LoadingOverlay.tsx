import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingOverlayProps {
  status: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ status }) => {
  return (
    <div className="absolute inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse"></div>
      
      <div className="relative z-10">
        <div className="relative inline-block">
            <Loader2 className="w-20 h-20 text-yellow-400 animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full blur-2xl opacity-40 animate-ping"></div>
            </div>
        </div>

        <h3 className="mt-8 text-4xl font-jojo text-white tracking-widest animate-pulse drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
          {status}
        </h3>
        
        {/* Menacing Characters */}
        <div className="absolute -top-12 -left-12 text-6xl font-black text-purple-600 animate-bounce select-none" style={{ animationDuration: '2s' }}>
          ゴ
        </div>
        <div className="absolute -bottom-12 -right-12 text-6xl font-black text-purple-600 animate-bounce select-none" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
          ゴ
        </div>
      </div>

      {/* Decorative Arrow */}
      <div className="absolute bottom-4 left-4 w-0 h-0 border-l-[20px] border-l-transparent border-t-[20px] border-t-yellow-400 border-r-[20px] border-r-transparent transform -rotate-45"></div>
    </div>
  );
};

export default LoadingOverlay;