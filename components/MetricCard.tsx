import React from 'react';
import { MetricCategory } from '../types';

interface MetricCardProps {
  title: string;
  icon?: React.ReactNode;
  category: MetricCategory;
  children: React.ReactNode;
  onViewDetails: () => void;
  className?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, icon, children, onViewDetails, className = "" }) => {
  return (
    <div 
      onClick={onViewDetails}
      className={`bg-white rounded-3xl border border-slate-100 shadow-[0_2px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)] hover:border-emerald-100 transition-all duration-300 h-full p-7 cursor-pointer group relative overflow-hidden ${className}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-4">
          {icon && (
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100/50 shadow-sm transition-colors">
              {icon}
            </div>
          )}
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider group-hover:text-emerald-800 transition-colors">{title}</h3>
        </div>
        
        <div className="w-9 h-9 rounded-full bg-slate-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 text-emerald-500 border border-slate-100">
           <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
        </div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-[calc(100%-4rem)]">
        {children}
      </div>

      {/* Decorative gradient blob */}
      <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-emerald-50/60 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
};

export default MetricCard;