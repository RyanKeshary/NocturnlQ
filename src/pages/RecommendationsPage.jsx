import React from 'react';
import RecommendationPanel from '../components/RecommendationPanel';
import { Sparkles } from 'lucide-react';

const RecommendationsPage = () => {
  return (
    <div className="animate-in fade-in duration-500 max-w-7xl mx-auto space-y-12">
      <div className="mb-12 p-10 rounded-[2.5rem] bg-linear-to-br from-(--color-brand-primary) via-(--color-brand-secondary) to-(--color-brand-accent) text-white relative overflow-hidden shadow-2xl group">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full mix-blend-overlay filter blur-[120px] opacity-20 animate-pulse"></div>
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-xl border border-white/30 shadow-2xl">
              <Sparkles className="text-white animate-pulse" size={24} />
            </div>
            <span className="font-black tracking-[0.3em] uppercase text-xs text-white/80 italic">Neural Recommendation Engine</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tightest mb-6 uppercase italic">Healthy <span className="text-white overflow-hidden relative inline-block group-hover:scale-105 transition-transform">Alternatives</span></h1>
          <p className="text-white/90 text-xl md:text-2xl max-w-3xl font-medium italic leading-tight">We don't just suggest — we analyze molecular metadata to find your perfect metabolic deflection.</p>
        </div>
      </div>
      
      <div className="mb-8 flex items-center justify-between px-2">
        <h2 className="text-3xl font-black text-(--color-text-bright) tracking-tightest uppercase italic">Deflection Protocols</h2>
        <div className="text-[10px] font-black text-(--color-brand-primary) bg-(--color-brand-primary)/10 px-6 py-2.5 rounded-full border border-(--color-brand-primary)/20 shadow-xl shadow-black/5 uppercase tracking-widest italic">
          Logic: 14 High-Risk Points
        </div>
      </div>

      <RecommendationPanel />
    </div>
  );
};

export default RecommendationsPage;
