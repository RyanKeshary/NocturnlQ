import React, { useEffect, useRef } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { Leaf, Droplets, Zap, TrendingDown, ArrowRight, Star } from 'lucide-react';

const impactData = [
  { label: 'Total Items Swapped', value: 12482, icon: <Leaf className="text-green-400" />, suffix: '' },
  { label: 'Grams Sugar Avoided', value: 485600, icon: <Droplets className="text-blue-400" />, suffix: 'g' },
  { label: 'Calories Saved City-Wide', value: 3240000, icon: <Zap className="text-yellow-400" />, suffix: 'kcal' },
];

const topSwap = {
  original: "Paneer Pizza",
  alternative: "Tandoori Paneer Wrap",
  count: 3450,
};

const swapLeaderboard = [
  { rank: 1, original: "Paneer Pizza", alternative: "Tandoori Paneer Wrap", count: 3450, impact: "High" },
  { rank: 2, original: "Double Cheese Burger", alternative: "Grilled Chicken Salad", count: 2890, impact: "Critical" },
  { rank: 3, original: "Loaded Nachos", alternative: "Hummus & Carrot Sticks", count: 2150, impact: "High" },
  { rank: 4, original: "Chocolate Shake", alternative: "Berry Smoothie (No Sugar)", count: 1920, impact: "Moderate" },
  { rank: 5, original: "Butter Chicken & Naan", alternative: "Roasted Chicken & Veggies", count: 1540, impact: "High" },
];

const AnimatedNumber = ({ value, suffix }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const displayValue = useTransform(spring, (current) => 
    Math.floor(current).toLocaleString() + suffix
  );

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const CollectiveImpactTracker = () => {
  return (
    <div className="glass-panel p-8 mt-12 bg-(--color-glass-bg) border-(--color-glass-border) backdrop-blur-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-2 h-full bg-linear-to-b from-green-500 to-transparent opacity-50"></div>
      
      <div className="flex flex-col mb-12">
        <h2 className="text-3xl font-black text-(--color-text-bright) flex items-center uppercase italic tracking-tightest mb-2">
          <TrendingDown className="mr-4 text-green-400" size={28} />
          Collective Bio-Defense Impact
        </h2>
        <p className="text-(--color-text-dim)/40 text-[10px] font-black uppercase tracking-[0.3em] italic">
          City-Wide Behavioral Meta-Tracking (Monthly Cycle)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {impactData.map((item, idx) => (
          <div key={idx} className="bg-(--color-bg-deep) p-6 rounded-3xl border border-(--color-glass-border) shadow-inner flex flex-col justify-center">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-(--color-bg-surface) rounded-xl border border-(--color-glass-border)">
                {item.icon}
              </div>
              <span className="text-[10px] font-black text-(--color-text-dim)/60 uppercase tracking-widest italic">{item.label}</span>
            </div>
            <p className="text-4xl font-black text-(--color-text-bright) italic tracking-tighter">
              <AnimatedNumber value={item.value} suffix={item.suffix} />
            </p>
          </div>
        ))}

        <div className="bg-green-500/10 p-6 rounded-3xl border border-green-500/20 shadow-xl shadow-green-500/5 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10 text-green-400 pointer-events-none">
            <Star size={100} />
          </div>
          <div className="flex flex-col h-full justify-between relative z-10">
            <div>
              <span className="text-[10px] font-black text-green-400 uppercase tracking-widest italic mb-4 block">Most Dominant Swap</span>
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-xs font-bold text-(--color-text-bright)/80 line-through opacity-50">{topSwap.original}</span>
                <ArrowRight size={14} className="text-green-400" />
                <span className="text-sm font-black text-(--color-text-bright) uppercase italic">{topSwap.alternative}</span>
              </div>
            </div>
            <p className="text-2xl font-black text-green-400 italic">
              <AnimatedNumber value={topSwap.count} suffix="" /> Cycles
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="bg-(--color-bg-surface)/50 p-8 rounded-4xl border border-(--color-glass-border) shadow-2xl">
          <h3 className="text-green-400 font-black text-[12px] uppercase tracking-[0.3em] mb-8 flex items-center italic">
            <Star size={16} className="mr-3" /> Behavioral Modification Leaderboard
          </h3>

          <div className="overflow-hidden">
            <div className="grid grid-cols-1 gap-4">
              {swapLeaderboard.map((swap, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row items-center justify-between p-5 bg-(--color-bg-deep) rounded-2xl border border-(--color-glass-border) hover:border-green-500/30 transition-all group/item"
                >
                  <div className="flex items-center space-x-6 w-full md:w-auto mb-4 md:mb-0">
                    <span className="text-2xl font-black text-(--color-text-dim)/30 italic w-8">{swap.rank}</span>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                      <span className="text-xs font-bold text-(--color-text-dim)/60 line-through">{swap.original}</span>
                      <ArrowRight size={16} className="text-green-400 hidden sm:block" />
                      <span className="text-sm font-black text-(--color-text-bright) uppercase italic">{swap.alternative}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-8 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-(--color-glass-border)/50 pt-4 md:pt-0">
                    <div className="flex flex-col items-center md:items-end">
                      <span className="text-[9px] font-black text-(--color-text-dim)/40 uppercase tracking-widest mb-1 italic">Swap Instances</span>
                      <span className="text-lg font-black text-(--color-text-bright) italic">{swap.count.toLocaleString()}</span>
                    </div>
                    <div className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest italic shadow-xl ${
                      swap.impact === "Critical" ? "bg-red-500/10 text-red-500 border border-red-500/20" : 
                      swap.impact === "High" ? "bg-green-500/10 text-green-400 border border-green-500/20" : 
                      "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    }`}>
                      {swap.impact} Impact
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectiveImpactTracker;
