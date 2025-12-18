import React from 'react';
import { MetricTrend } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface HealthScoreProps {
  score: number;
  trend: MetricTrend;
}

const HealthScore: React.FC<HealthScoreProps> = ({ score, trend }) => {
  // Gauge Configuration
  const radius = 85;
  const stroke = 14; // Thicker arc
  const gap = 3; // Gap between segments
  const normalizedScore = Math.min(Math.max(score, 0), 100);
  
  // Calculate needle rotation (-90 to 90 degrees)
  const rotation = (normalizedScore / 100) * 180 - 90;

  // Segment colors: Red -> Amber -> Lime -> Emerald
  const getSegmentColor = (segment: number) => {
    switch(segment) {
      case 0: return '#f43f5e'; // Grade D: Rose-500
      case 1: return '#fbbf24'; // Grade C: Amber-400
      case 2: return '#a3e635'; // Grade B: Lime-400
      case 3: return '#10b981'; // Grade A: Emerald-500
      default: return '#e2e8f0';
    }
  };

  const getTextColor = (s: number) => {
    if (s < 25) return 'text-rose-500';
    if (s < 50) return 'text-amber-500';
    if (s < 75) return 'text-lime-600';
    return 'text-emerald-500';
  };
  
  // Helper to calculate cartesian coordinates from polar
  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  // Helper to create arc path definition
  const describeArc = (startAngle: number, endAngle: number) => {
    const start = polarToCartesian(110, 110, radius, endAngle);
    const end = polarToCartesian(110, 110, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", start.x, start.y, 
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y
    ].join(" ");
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-[0_2px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 h-full flex flex-col items-center justify-between relative overflow-hidden">
       {/* Title */}
       <div className="text-center z-10 w-full flex justify-between items-center mb-2">
         <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Customer Health</h2>
         <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-slate-50 border border-slate-100 ${trend.direction === 'up' ? 'text-emerald-600' : trend.direction === 'down' ? 'text-rose-500' : 'text-slate-500'}`}>
            {trend.direction === 'up' ? <TrendingUp className="w-3 h-3" /> : 
             trend.direction === 'down' ? <TrendingDown className="w-3 h-3" /> :
             <Minus className="w-3 h-3" />}
            <span>{Math.abs(trend.percentageChange)}%</span>
         </div>
       </div>

       {/* Gauge Graphic */}
       <div className="flex-1 w-full flex items-center justify-center relative z-10 py-6">
         <div className="relative w-full aspect-[2/1.1] max-h-[260px]">
            <svg viewBox="0 0 220 120" className="w-full h-full overflow-visible">
               
               {/* Labels */}
               <text x="25" y="85" className="text-[10px] fill-slate-400 font-bold uppercase" transform="rotate(-55, 25, 85)">Grade D</text>
               <text x="55" y="30" className="text-[10px] fill-slate-400 font-bold uppercase" transform="rotate(-25, 55, 30)">Grade C</text>
               <text x="165" y="30" className="text-[10px] fill-slate-400 font-bold uppercase" transform="rotate(25, 165, 30)">Grade B</text>
               <text x="195" y="85" className="text-[10px] fill-slate-400 font-bold uppercase" transform="rotate(55, 195, 85)">Grade A</text>

               {/* Gauge Segments */}
               <path d={describeArc(180, 225 - gap)} fill="none" stroke={getSegmentColor(0)} strokeWidth={stroke} strokeLinecap="round" />
               <path d={describeArc(225 + gap, 270 - gap)} fill="none" stroke={getSegmentColor(1)} strokeWidth={stroke} strokeLinecap="round" />
               <path d={describeArc(270 + gap, 315 - gap)} fill="none" stroke={getSegmentColor(2)} strokeWidth={stroke} strokeLinecap="round" />
               <path d={describeArc(315 + gap, 360)} fill="none" stroke={getSegmentColor(3)} strokeWidth={stroke} strokeLinecap="round" />

               {/* Inner Ticks */}
                {Array.from({ length: 41 }).map((_, i) => {
                  const angle = 180 + (i * (180/40));
                  const isMajor = i % 10 === 0;
                  const tickLength = isMajor ? 6 : 3;
                  const innerR = radius - 18;
                  const p1 = polarToCartesian(110, 110, innerR, angle);
                  const p2 = polarToCartesian(110, 110, innerR - tickLength, angle);
                  return (
                    <line 
                      key={i} 
                      x1={p1.x} y1={p1.y} 
                      x2={p2.x} y2={p2.y} 
                      stroke={isMajor ? "#94a3b8" : "#e2e8f0"} 
                      strokeWidth={isMajor ? 1.5 : 1} 
                    />
                  );
                })}

               {/* Needle */}
               <g transform={`rotate(${rotation}, 110, 110)`} className="transition-transform duration-1000 ease-out drop-shadow-sm">
                 <path d="M 110 110 L 110 35" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
                 <circle cx="110" cy="110" r="6" fill="#1e293b" stroke="white" strokeWidth="2" />
               </g>
            </svg>
            
            {/* Big Score Display */}
            <div className="absolute bottom-0 left-0 right-0 text-center transform translate-y-4">
               <div className={`text-8xl font-bold tracking-tighter leading-none ${getTextColor(score)}`}>
                 {score}
               </div>
               <p className="text-slate-400 font-medium text-sm mt-2 uppercase tracking-wide">
                 {score < 25 ? 'Critical' : score < 50 ? 'At Risk' : score < 75 ? 'Healthy' : 'Excellent'}
               </p>
            </div>
         </div>
       </div>
    </div>
  );
};

export default HealthScore;