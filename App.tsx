import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Zap, RotateCcw, ArrowRight, Wand2, Download } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import StandStats from './components/StandStats';
import LoadingOverlay from './components/LoadingOverlay';
import LandingScreen from './components/LandingScreen';
import MenacingEffect from './components/MenacingEffect';
import { generateStandImage, generateStandStats, refineStandImage } from './services/geminiService';
import { generateStandCard } from './services/cardGenerator';
import { StandData, GenerationStatus } from './types';

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [standData, setStandData] = useState<StandData | null>(null);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [prompt, setPrompt] = useState<string>("将这个人变成强大的JOJO替身。");
  const [loadingMessage, setLoadingMessage] = useState<string>("");
  
  // Refinement State
  const [refinePrompt, setRefinePrompt] = useState<string>("");
  const [isRefining, setIsRefining] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);

  const handleEnterApp = () => {
    setHasEntered(true);
  };

  const handleImageSelect = (base64: string) => {
    setOriginalImage(base64);
    setGeneratedImage(null);
    setStandData(null);
    setStatus(GenerationStatus.IDLE);
    setRefinePrompt("");
  };

  const handleGenerate = async () => {
    if (!originalImage) return;

    try {
      setStatus(GenerationStatus.GENERATING);
      setLoadingMessage("精神力量觉醒中...");
      
      const base64Data = originalImage.split(',')[1];

      // Parallel execution for speed
      const imagePromise = generateStandImage(base64Data, prompt);
      const statsPromise = generateStandStats(base64Data);

      const [imgResult, statsResult] = await Promise.all([
        imagePromise,
        statsPromise
      ]);

      setGeneratedImage(imgResult);
      setStandData(statsResult);
      setStatus(GenerationStatus.COMPLETE);

    } catch (error) {
      console.error(error);
      setStatus(GenerationStatus.ERROR);
      alert("觉醒失败。精神力量太弱了。请重试。");
    }
  };

  const handleRefine = async () => {
    if (!generatedImage || !refinePrompt.trim()) return;

    try {
        setIsRefining(true);
        const base64Data = generatedImage.split(',')[1];
        
        const refinedImg = await refineStandImage(base64Data, refinePrompt);
        setGeneratedImage(refinedImg);
        setRefinePrompt(""); 
    } catch (error) {
        console.error("Refinement failed", error);
        alert("进化失败。请尝试不同的指令。");
    } finally {
        setIsRefining(false);
    }
  };

  const handleDownloadCard = async () => {
    if (!generatedImage || !standData) return;
    
    try {
        setIsDownloading(true);
        const cardDataUrl = await generateStandCard(generatedImage, standData);
        
        const link = document.createElement('a');
        link.href = cardDataUrl;
        link.download = `${standData.name}_StandCard.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    } catch (error) {
        console.error("Download failed", error);
        alert("生成卡片失败。请重试。");
    } finally {
        setIsDownloading(false);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setStandData(null);
    setStatus(GenerationStatus.IDLE);
    setRefinePrompt("");
  };

  return (
    <>
    {!hasEntered && <LandingScreen onEnter={handleEnterApp} />}
    
    <div className={`h-screen w-screen bg-[#0b0b0f] text-gray-200 overflow-hidden flex flex-col relative selection:bg-purple-500 selection:text-white transition-opacity duration-1000 ${hasEntered ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Dynamic Background Effects */}
        <MenacingEffect />
        
        {/* Static Background Gradients */}
        <div className="fixed inset-0 pointer-events-none z-0">
             <div className="absolute top-0 right-0 w-[50vh] h-[50vh] bg-purple-900/10 rounded-full blur-[80px] animate-pulse"></div>
             <div className="absolute bottom-0 left-0 w-[50vh] h-[50vh] bg-yellow-900/10 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Compact Horizontal Header */}
        <header className="flex-none h-14 md:h-16 flex items-center justify-between px-6 z-20 border-b border-white/5 bg-black/20 backdrop-blur-md">
             <div className="flex items-center gap-4">
                <h1 className="font-jojo text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 tracking-wide transform -skew-x-6 hover:scale-105 transition-transform cursor-default">
                    赈助人 JOJO STYLE
                </h1>
                <div className="text-2xl text-purple-600 font-bold opacity-80 animate-pulse font-serif hidden lg:block pb-2 select-none">
                    ゴゴゴ
                </div>
             </div>
             <div className="bg-black text-white px-3 py-1 transform skew-x-12 border border-purple-500 hidden sm:block shadow-[2px_2px_0px_#a855f7]">
                <p className="transform -skew-x-12 text-[10px] md:text-xs tracking-widest font-bold text-purple-400">
                    POWERED BY GEMINI 2.5 FLASH
                </p>
            </div>
        </header>

        {/* Main Landscape Layout */}
        <main className="flex-1 flex flex-row overflow-hidden p-4 gap-4 z-10">
            
            {/* Left Panel: Input & Controls (30-35%) */}
            <div className="w-[35%] min-w-[320px] max-w-[450px] flex flex-col gap-4 h-full">
                
                {/* Upper: Vessel (Image) */}
                <div className="flex-1 min-h-0 flex flex-col">
                     <div className="flex items-center justify-between mb-2 px-1 flex-none">
                         <h2 className="text-base font-jojo text-pink-500 tracking-wider flex items-center gap-2">
                             I. 容器 (VESSEL) <span className="text-[10px] opacity-50 font-sans tracking-normal">UPLOAD</span>
                         </h2>
                         {originalImage && (
                            <button 
                                onClick={handleReset}
                                className="text-[10px] font-bold bg-neutral-800 hover:bg-red-900/50 text-white px-2 py-0.5 rounded border border-neutral-600 transition-colors uppercase tracking-widest hover:border-red-500"
                            >
                                重置 (Reset)
                            </button>
                        )}
                     </div>
                     <div className="flex-1 relative group min-h-0 transition-transform duration-300 hover:scale-[1.01]">
                        <div className="absolute inset-0 bg-purple-600 transform translate-x-2 translate-y-2 jojo-border transition-transform group-hover:translate-x-3 group-hover:translate-y-3"></div>
                        <div className="relative bg-neutral-900 z-10 h-full">
                            <ImageUploader 
                                onImageSelect={handleImageSelect} 
                                selectedImage={originalImage} 
                            />
                        </div>
                    </div>
                </div>

                {/* Lower: Controls */}
                <div className={`flex-none transition-all duration-500 ${originalImage ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4 pointer-events-none grayscale'}`}>
                    <div className="flex items-center mb-2 px-1">
                         <h2 className="text-base font-jojo text-cyan-400 tracking-wider flex items-center gap-2">
                             II. 唤醒 (INVOCATION) <span className="text-[10px] opacity-50 font-sans tracking-normal">GENERATE</span>
                         </h2>
                    </div>
                    
                    <div className="relative bg-neutral-900 p-3 md:p-4 border-2 border-neutral-700 jojo-border shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] transition-all focus-within:border-cyan-500 focus-within:shadow-[4px_4px_0px_0px_rgba(6,182,212,0.5)]">
                         <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full bg-black/50 border border-neutral-700 p-2 text-white focus:border-cyan-400 outline-none resize-none h-16 md:h-20 mb-2 text-xs md:text-sm transition-colors"
                            placeholder="描述你想要的替身外貌..."
                        />
                        
                        <button
                            onClick={handleGenerate}
                            disabled={status === GenerationStatus.GENERATING || !originalImage}
                            className={`
                                w-full py-2 md:py-3 font-jojo text-xl md:text-2xl tracking-widest uppercase transition-all relative overflow-hidden group
                                ${status === GenerationStatus.GENERATING || !originalImage 
                                    ? 'bg-neutral-800 text-neutral-600' 
                                    : 'bg-yellow-400 text-black hover:bg-yellow-300 hover:scale-[1.02] active:scale-[0.98]'
                                }
                            `}
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {status === GenerationStatus.GENERATING ? (
                                    <>唤醒中...</>
                                ) : (
                                    <>觉醒 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                                )}
                            </span>
                            {/* Button Shine Effect */}
                            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] skew-x-12 group-hover:animate-[shine_0.75s_ease-in-out]"></div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Output (65-70%) */}
            <div className="flex-1 h-full relative pl-2 md:pl-4 border-l-2 border-dashed border-white/10">
                
                {/* Empty State */}
                {!generatedImage && status !== GenerationStatus.GENERATING && (
                     <div className="h-full flex flex-col items-center justify-center text-center border-4 border-dashed border-neutral-800 bg-neutral-900/50 jojo-border opacity-50">
                         <div className="relative">
                            <Zap size={64} className="text-neutral-600 mb-4 animate-pulse" />
                            <div className="absolute -top-4 -right-4 text-purple-600 font-jojo text-4xl opacity-50">ゴ</div>
                         </div>
                         <h3 className="font-jojo text-3xl md:text-4xl text-neutral-600 mb-2">AWAITING SPIRIT</h3>
                         <p className="text-neutral-600 font-mono text-xs uppercase tracking-widest">Upload & Invoke</p>
                    </div>
                )}

                {/* Results Container */}
                {(generatedImage || status === GenerationStatus.GENERATING) && (
                    <div className="grid grid-cols-2 gap-4 h-full">
                        
                        {/* Column 1: Image & Evolution */}
                        <div className="flex flex-col h-full gap-3 overflow-hidden">
                            {/* Generated Image */}
                            <div className="flex-1 min-h-0 relative bg-neutral-900 p-1 border-4 border-white shadow-[0_0_20px_rgba(168,85,247,0.3)] transform -rotate-1 overflow-hidden group transition-all duration-300 hover:rotate-0 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] z-10 hover:z-20">
                                {(status === GenerationStatus.GENERATING || isRefining) && (
                                    <LoadingOverlay status={isRefining ? "替身进化中..." : loadingMessage} />
                                )}
                                {generatedImage && (
                                    <>
                                        <img 
                                            src={generatedImage} 
                                            alt="Stand" 
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute bottom-2 right-2 font-jojo text-4xl text-pink-500 opacity-80 mix-blend-hard-light pointer-events-none animate-pulse">ゴゴ</div>
                                    </>
                                )}
                            </div>

                            {/* Evolution & Download Controls */}
                            {generatedImage && status === GenerationStatus.COMPLETE && (
                                <div className="flex-none flex flex-col gap-2 animate-in slide-in-from-bottom-4 duration-500">
                                    <div className="bg-purple-900/20 border border-purple-500/50 p-2 jojo-border flex gap-2 items-center hover:bg-purple-900/30 transition-colors">
                                        <Wand2 size={16} className="text-purple-400" />
                                        <input 
                                            type="text" 
                                            value={refinePrompt}
                                            onChange={(e) => setRefinePrompt(e.target.value)}
                                            placeholder='进化指令 (例: 添加火焰)'
                                            className="flex-1 bg-transparent border-b border-purple-500/30 px-2 py-1 text-xs text-white focus:border-purple-400 outline-none transition-colors"
                                            onKeyDown={(e) => e.key === 'Enter' && handleRefine()}
                                        />
                                        <button 
                                            onClick={handleRefine}
                                            disabled={!refinePrompt.trim() || isRefining}
                                            className="bg-purple-600 hover:bg-purple-500 text-white text-xs px-3 py-1 uppercase font-bold disabled:opacity-50 transition-colors transform active:scale-95"
                                        >
                                            GO
                                        </button>
                                    </div>
                                    <button
                                        onClick={handleDownloadCard}
                                        disabled={isDownloading}
                                        className="w-full bg-neutral-800 hover:bg-neutral-700 text-yellow-400 text-xs font-bold py-2 flex items-center justify-center gap-2 border border-yellow-400/30 uppercase tracking-wider transition-all transform hover:-translate-y-0.5 shadow-[0_4px_0_0_rgba(0,0,0,0.5)] active:shadow-none active:translate-y-0"
                                    >
                                        {isDownloading ? <span className="animate-pulse">Saving...</span> : <><Download size={14} /> 保存卡片 (Save Card)</>}
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Column 2: Stats */}
                        <div className="h-full min-h-0 overflow-hidden">
                            {standData ? (
                                <div className="h-full animate-in slide-in-from-right-8 duration-700">
                                    <StandStats data={standData} />
                                </div>
                            ) : (
                                status === GenerationStatus.COMPLETE && (
                                    <div className="h-full flex items-center justify-center text-neutral-600 font-mono text-xs border border-neutral-800 bg-neutral-900/30">
                                        <div className="animate-pulse flex flex-col items-center">
                                            <span>分析精神数据中...</span>
                                            <span className="text-2xl mt-2 animate-bounce text-purple-500">?</span>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                )}
            </div>
        </main>
    </div>
    </>
  );
};

export default App;