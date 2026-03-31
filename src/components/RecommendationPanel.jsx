import React from 'react';
import FoodCard from './FoodCard';
import { foodDatabase } from '../data/foodData';
import { defaultRecommendations } from '../data/recommendationsData';
import { ArrowRight, Search, Zap, ExternalLink, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

/**
 * Recommendation Panel Component
 * Displays healthier food alternatives with direct links to food platforms.
 */
const RecommendationPanel = () => {
  const { addPoints } = useApp();

  const handleOrder = (platform, foodName) => {
    const query = encodeURIComponent(foodName);
    const url = platform === 'swiggy' 
      ? `https://www.swiggy.com/search?query=${query}`
      : `https://www.zomato.com/search?q=${query}`;
    
    // Reward user for selecting healthy deflection
    addPoints(25, `Healthy deflection: ${foodName}`);
    
    window.open(url, '_blank');
  };


  return (
    <div className="space-y-6">
      {defaultRecommendations.map((rec, index) => {
        const originalItem = foodDatabase.find(f => f.id === rec.originalId);
        const betterItem = foodDatabase.find(f => f.id === rec.recommendedId);
        
        if (!originalItem || !betterItem) return null;

        return (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
            className="group relative"
          >
            {/* Outer Glow */}
            <div className="absolute -inset-0.5 bg-linear-to-r from-orange-500/20 to-orange-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-duration-700" />
            
            <div className="glass-panel p-5 md:p-8 border-white/5 bg-[#0c0604]/40 backdrop-blur-3xl rounded-3xl relative z-10 overflow-hidden border-l-4 border-l-orange-500/50 group-hover:border-l-orange-500 transition-all duration-500">
              
              {/* Scanline Effect */}
              <div className="absolute inset-0 bg-linear-to-b from-transparent via-white/[0.02] to-transparent h-1/2 w-full -translate-y-full group-hover:translate-y-[200%] transition-transform duration-2000 ease-in-out pointer-events-none" />

              <div className="flex flex-col xl:flex-row items-center gap-8">
                
                {/* Threat Node (Original) */}
                <div className="flex-1 w-full opacity-40 group-hover:opacity-60 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/50 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                    <span className="text-[10px] font-black text-red-500/80 uppercase tracking-[0.2em] italic">Risk Detection</span>
                  </div>
                  <FoodCard food={originalItem} isRecommended={false} compact={true} />
                </div>

                {/* Intervention Vector */}
                <div className="flex flex-row xl:flex-col items-center justify-center gap-4 shrink-0">
                  <div className="h-px xl:w-px xl:h-12 bg-linear-to-b from-transparent via-white/10 to-transparent" />
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 90 }}
                    className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shadow-2xl group-hover:bg-orange-500/20 group-hover:border-orange-500/40 transition-all"
                  >
                     <ArrowRight className="text-orange-500 rotate-90 xl:rotate-0" size={20} />
                  </motion.div>
                  <div className="flex flex-col items-center">
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-orange-500 italic mb-1">Deflect</span>
                    <div className="h-px xl:w-px xl:h-12 bg-linear-to-b from-white/10 via-white/10 to-transparent" />
                  </div>
                </div>

                {/* Optimized Node (Recommended) */}
                <div className="flex-1 w-full relative">
                  <div className="absolute -top-1 -right-1 w-20 h-20 bg-green-500/5 blur-2xl rounded-full" />
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse" />
                      <span className="text-[10px] font-black text-green-500 uppercase tracking-[0.2em] italic">Protocol Upgrade</span>
                    </div>
                    <div className="px-2 py-1 rounded-md bg-green-500/10 border border-green-500/20 flex items-center gap-1">
                       <Zap size={10} className="text-green-500 fill-green-500" />
                       <span className="text-[8px] font-black text-green-500 italic">OPTIMIZED</span>
                    </div>
                  </div>
                  <FoodCard food={betterItem} isRecommended={true} improvement={rec.improvement} compact={true} />
                </div>

                {/* Hub Actions */}
                <div className="xl:w-48 w-full flex flex-row xl:flex-col gap-3 shrink-0">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOrder('swiggy', betterItem.name)}
                    className="flex-1 py-4 px-4 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-[10px] shadow-2xl transition-all flex items-center justify-center uppercase tracking-[0.2em] italic border border-orange-400/20"
                  >
                    <ShoppingBag size={14} className="mr-2" />
                    Swiggy Node
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOrder('zomato', betterItem.name)}
                    className="flex-1 py-4 px-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 text-white/60 hover:text-white font-black text-[10px] shadow-xl transition-all flex items-center justify-center uppercase tracking-[0.2em] italic"
                  >
                    <Zap size={14} className="mr-2" />
                    Zomato Node
                  </motion.button>
                </div>

              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default RecommendationPanel;
