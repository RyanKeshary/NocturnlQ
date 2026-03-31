import React from 'react';
import RecommendationPanel from '../components/RecommendationPanel';
import { Sparkles, Trophy, Zap, Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';

/**
 * Recommendations Page
 * Central intelligence hub for healthy food deflection.
 */
const RecommendationsPage = () => {
  const { points } = useApp();

  return (
    <div className="animate-in fade-in duration-500 max-w-7xl mx-auto space-y-12">
      
      {/* 3D Hero Section */}
      <div className="mb-12 p-8 md:p-12 rounded-[2.5rem] bg-[#120805] text-white relative overflow-hidden shadow-2xl group border border-white/5">
        
        {/* Generated 3D Asset Background */}
        <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-60 group-hover:opacity-80 transition-opacity">
           <img 
             src="recommendations_hero_3d_1774948173564.png" 
             className="w-full h-full object-cover mix-blend-screen mask-image-linear-left" 
             alt="3D Recommendations Neural Assets"
           />
        </div>

        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="relative z-10 max-w-2xl"
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center backdrop-blur-xl border border-orange-500/20 shadow-2xl">
              <Sparkles className="text-orange-500 animate-pulse" size={24} />
            </div>
            <span className="font-black tracking-[0.3em] uppercase text-[10px] text-orange-500/80 italic">Neural Recommendation Engine v4.2</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tightest mb-6 uppercase italic leading-none">
            Healthy <br /> <span className="bg-clip-text text-transparent bg-linear-to-r from-white to-white/40">Alternatives</span>
          </h1>
          
          <p className="text-white/40 text-lg md:text-xl font-medium italic leading-relaxed mb-8">
            Analyzing molecular metadata to provide optimal metabolic deflection nodes. Select a protocol to earn Nodes.
          </p>

          <div className="flex flex-wrap gap-4">
             <div className="flex flex-col p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="text-[8px] font-black uppercase text-white/30 tracking-widest mb-1">Available Rewards</span>
                <div className="flex items-center gap-2">
                   <Trophy size={16} className="text-orange-500" />
                   <span className="text-xl font-black text-white italic tracking-tighter">25 NODES / Protocol</span>
                </div>
             </div>
             <div className="flex flex-col p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 backdrop-blur-md">
                <span className="text-[8px] font-black uppercase text-orange-500/50 tracking-widest mb-1">Your Total Synergy</span>
                <div className="flex items-center gap-2">
                   <Zap size={16} className="text-orange-500 animate-pulse" />
                   <span className="text-xl font-black text-white italic tracking-tighter">{points.toLocaleString()} <span className="text-orange-500">NODES</span></span>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
      
      {/* Search & Intelligence Filtering (Placeholders for now) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tightest uppercase italic">Deflection Protocols</h2>
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mt-1">Found 14 High-Risk Intercepts</p>
        </div>
        <div className="flex items-center gap-4">
           <button className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors text-white/50"><Download size={18} /></button>
           <div className="flex items-center gap-2 bg-orange-500/5 border border-orange-500/10 px-6 py-2.5 rounded-full shadow-2xl">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest italic">Live Logic Active</span>
           </div>
        </div>
      </div>

      <RecommendationPanel />
    </div>
  );
};

export default RecommendationsPage;

