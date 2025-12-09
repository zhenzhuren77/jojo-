import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { StandData } from '../types';

interface StandStatsProps {
  data: StandData;
}

const statToNumber = (grade: string): number => {
  const map: Record<string, number> = { 
    'A': 5, 'B': 4, 'C': 3, 'D': 2, 'E': 1, 
    '∞': 6, '?': 0 
  };
  return map[grade.toUpperCase()] || 1;
};

const StandStats: React.FC<StandStatsProps> = ({ data }) => {
  const chartData = [
    { subject: '破坏力', A: statToNumber(data.stats.power), fullMark: 6 },
    { subject: '速度', A: statToNumber(data.stats.speed), fullMark: 6 },
    { subject: '射程', A: statToNumber(data.stats.range), fullMark: 6 },
    { subject: '持久力', A: statToNumber(data.stats.durability), fullMark: 6 },
    { subject: '精密度', A: statToNumber(data.stats.precision), fullMark: 6 },
    { subject: '成长性', A: statToNumber(data.stats.potential), fullMark: 6 },
  ];

  return (
    <div className="relative h-full flex flex-col">
      {/* Eye Catch Background Shape */}
      <div className="absolute inset-0 bg-zinc-900 border-4 border-yellow-400 jojo-border shadow-[10px_10px_0px_0px_rgba(168,85,247,1)] z-0 pointer-events-none"></div>

      <div className="relative z-10 p-4 flex flex-col h-full overflow-hidden">
        {/* Header Section with Arrow */}
        <div className="flex items-start justify-between mb-2 flex-none">
            <div className="bg-purple-600 text-white px-3 py-0.5 -ml-6 mt-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform -skew-x-12">
                <span className="block transform skew-x-12 font-jojo tracking-widest text-base">替身使者</span>
            </div>
            <div className="text-right">
                <div className="bg-yellow-400 text-black px-4 py-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-1">
                    <h2 className="font-jojo text-2xl md:text-3xl uppercase tracking-wider leading-none">
                        {data.name}
                    </h2>
                </div>
            </div>
        </div>

        {/* Ability Description Area */}
        <div className="bg-black/40 p-3 border-l-4 border-pink-500 mb-2 backdrop-blur-sm flex-none overflow-y-auto max-h-[25%] custom-scrollbar">
             <h3 className="text-pink-400 font-bold uppercase tracking-widest text-xs mb-1">能力: {data.abilityName}</h3>
             <p className="text-neutral-300 italic font-medium leading-relaxed text-sm">
                "{data.description}"
             </p>
        </div>

        {/* Radar Chart Area - Flexible Height */}
        <div className="flex-1 min-h-0 relative bg-gradient-to-b from-transparent to-purple-900/10 rounded-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
              <PolarGrid stroke="#525252" strokeWidth={2} />
              <PolarAngleAxis 
                  dataKey="subject" 
                  tick={{ fill: '#fbbf24', fontSize: 12, fontWeight: 900, fontFamily: '"ZCOOL QingKe HuangYou", cursive' }} 
              />
              <PolarRadiusAxis angle={30} domain={[0, 6]} tick={false} axisLine={false} />
              <Radar
                name="Stats"
                dataKey="A"
                stroke="#ec4899"
                strokeWidth={3}
                fill="#ec4899"
                fillOpacity={0.5}
              />
            </RadarChart>
          </ResponsiveContainer>
          
          {/* Overlay Text */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
             <span className="font-jojo text-6xl text-purple-500">ゴゴ</span>
          </div>
        </div>

        {/* Stats Grid - Fixed at bottom */}
        <div className="grid grid-cols-6 gap-1 mt-2 border-t-2 border-neutral-700 pt-2 flex-none">
            {Object.entries(data.stats).map(([key, value]) => {
                const labelMap: Record<string, string> = {
                    power: '破坏',
                    speed: '速度',
                    range: '射程',
                    durability: '持久',
                    precision: '精密',
                    potential: '成长'
                };
                return (
                    <div key={key} className="text-center">
                        <div className="text-[9px] text-neutral-500 uppercase tracking-tighter mb-0.5">{labelMap[key]}</div>
                        <div className={`
                            w-6 h-6 mx-auto flex items-center justify-center rounded-full font-black text-sm border-2
                            ${value === 'A' || value === '∞' ? 'border-yellow-400 text-yellow-400 bg-yellow-400/10' : 
                              value === 'B' ? 'border-pink-500 text-pink-500' : 
                              'border-neutral-600 text-neutral-400'}
                        `}>
                            {value}
                        </div>
                    </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};

export default StandStats;