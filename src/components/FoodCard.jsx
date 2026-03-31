import React from 'react';
import { ArrowRight, Leaf, ShieldAlert } from 'lucide-react';

/**
 * FoodCard Component
 * Displays nutritional data and risk profile for a food item.
 * Supports a 'compact' mode for dense layouts.
 */
const FoodCard = ({ food, isRecommended, improvement, compact = false }) => {
  const isHealthy = food.riskLabel === 'Healthy';

  return (
    <div className={`glass-panel overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] group relative border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl ${isRecommended ? 'ring-2 ring-green-500/30' : ''} ${compact ? 'rounded-2xl' : 'rounded-3xl hover:-translate-y-2'}`}>
      {isRecommended && (
        <div className={`absolute top-0 right-0 bg-green-500 text-white font-black z-20 flex items-center shadow-lg uppercase tracking-widest italic ${compact ? 'text-[8px] px-3 py-1 rounded-bl-xl' : 'text-[10px] px-4 py-1.5 rounded-bl-2xl'}`}>
          <Leaf size={compact ? 10 : 12} className="mr-2 animate-bounce" /> {compact ? 'Optimal' : 'Optimal Node'}
        </div>
      )}
      
      <div className={`${compact ? 'h-32' : 'h-56'} relative overflow-hidden`}>
        <img 
          src={food.image} 
          alt={food.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-linear-to-t from-(--color-bg-deep) via-(--color-bg-deep)/40 to-transparent"></div>
        <div className={`absolute left-4 right-4 ${compact ? 'bottom-3' : 'bottom-6'}`}>
          <h3 className={`text-white font-black leading-none drop-shadow-2xl uppercase italic tracking-tighter ${compact ? 'text-lg mb-1' : 'text-2xl mb-2'}`}>{food.name}</h3>
          <div className="flex items-center space-x-2">
            <span className={`rounded-lg font-black uppercase tracking-widest italic border shadow-lg ${compact ? 'px-2 py-0.5 text-[7px]' : 'px-3 py-1 text-[9px]'} ${isHealthy ? 'bg-green-500/20 text-green-400 border-green-500/30' : 'bg-red-500/20 text-red-400 border-red-500/30'}`}>
              {food.riskLabel}
            </span>
            <span className="text-white/60 font-black text-[8px] uppercase tracking-widest italic">{food.calories} KCAL</span>
          </div>
        </div>
      </div>
      
      <div className={compact ? 'p-3' : 'p-6'}>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className={`flex flex-col items-center rounded-xl bg-white/2 border border-white/5 ${compact ? 'p-1.5' : 'p-2'}`}>
            <span className="text-white/20 text-[7px] font-black uppercase tracking-widest">Sugar</span>
            <span className={`text-white font-black italic ${compact ? 'text-xs' : 'text-sm'}`}>{food.sugar}g</span>
          </div>
          <div className={`flex flex-col items-center rounded-xl bg-white/2 border border-white/5 ${compact ? 'p-1.5' : 'p-2'}`}>
            <span className="text-white/20 text-[7px] font-black uppercase tracking-widest">Lipids</span>
            <span className={`text-white font-black italic ${compact ? 'text-xs' : 'text-sm'}`}>{food.fat}g</span>
          </div>
          <div className={`flex flex-col items-center rounded-xl bg-white/2 border border-white/5 ${compact ? 'p-1.5' : 'p-2'}`}>
            <span className="text-white/20 text-[7px] font-black uppercase tracking-widest">Sodium</span>
            <span className={`text-white font-black italic ${compact ? 'text-xs' : 'text-sm'}`}>{(food.sodium/1000).toFixed(1)}g</span>
          </div>
        </div>

        {improvement ? (
           <div className={`bg-green-500/10 rounded-xl border border-green-500/20 text-green-400 font-black flex items-center uppercase tracking-widest italic ${compact ? 'p-2 text-[7px]' : 'p-3 text-[10px]'}`}>
             <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-ping shrink-0"></span>
             {improvement}
           </div>
        ) : (
           <div className={`bg-red-500/10 rounded-xl border border-red-500/20 text-red-500 font-black flex items-center uppercase tracking-widest italic ${compact ? 'p-2 text-[7px]' : 'p-3 text-[10px]'}`}>
             <ShieldAlert size={compact ? 12 : 16} className="mr-2 shrink-0 animate-pulse text-red-500" />
             {food.novaCategory} Protocol
           </div>
        )}
      </div>
    </div>
  );
};

export default FoodCard;
