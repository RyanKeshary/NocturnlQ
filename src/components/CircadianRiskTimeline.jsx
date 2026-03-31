import React from 'react';

const CircadianRiskTimeline = () => {
  return (
    <div className="glass-panel p-8 mb-10 relative overflow-hidden group border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
      <div className="absolute top-0 right-0 w-80 h-80 bg-(--color-brand-primary) rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-(--color-brand-accent) rounded-full mix-blend-screen filter blur-[120px] opacity-10 animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-black mb-2 tracking-tightest uppercase italic bg-clip-text text-transparent bg-linear-to-r from-(--color-brand-primary) via-(--color-brand-secondary) to-(--color-brand-accent) glow-text">
            Circadian Risk Timeline
          </h2>
          <p className="text-(--color-text-dim)/70 text-sm md:w-3/4 font-medium italic leading-relaxed">
            Late-night eating disrupts your circadian rhythm, increasing metabolic stress, insulin resistance, and poor digestion.
          </p>
        </div>
        <div className="mt-4 md:mt-0 px-6 py-2.5 rounded-2xl bg-(--color-brand-accent)/10 border border-(--color-brand-accent)/20 text-(--color-brand-accent) text-[11px] font-black uppercase tracking-widest flex items-center shadow-lg shadow-black/10">
          <span className="w-2.5 h-2.5 rounded-full bg-(--color-brand-accent) mr-3 animate-ping"></span>
          Current Time: High Risk
        </div>
      </div>

      <div className="relative pt-12 pb-6 px-4">
        {/* Timeline Line */}
        <div className="absolute top-[48%] left-4 right-4 h-3.5 -translate-y-1/2 rounded-full bg-linear-to-r from-yellow-400 via-(--color-brand-primary) to-(--color-brand-accent) overflow-hidden shadow-inner border border-white/5 opacity-80 decoration-black/20">
           <div className="h-full w-1/3 bg-white/20 animate-pulse"></div>
        </div>

        {/* Nodes */}
        <div className="relative flex justify-between">
          
          <div className="flex flex-col items-center group/node relative">
            <div className="w-7 h-7 rounded-full bg-(--color-bg-deep) border-4 border-yellow-400 z-10 shadow-xl shadow-yellow-400/20 group-hover/node:scale-125 transition-transform duration-300"></div>
            <div className="absolute -top-12 opacity-0 group-hover/node:opacity-100 transition-all duration-300 bg-(--color-bg-surface) px-4 py-1.5 rounded-xl text-[10px] font-black text-yellow-500 shadow-2xl whitespace-nowrap border border-yellow-400/20 translate-y-2 group-hover/node:translate-y-0">
              MEDIUM RISK STARTS
            </div>
            <span className="mt-5 text-xs font-black text-(--color-text-bright) uppercase tracking-tighter italic">10:00 PM</span>
            <span className="text-[9px] text-(--color-text-dim)/40 font-black uppercase tracking-[0.2em] transform -rotate-12 mt-1">Slowdown</span>
          </div>

          <div className="flex flex-col items-center group/node relative">
            <div className="w-10 h-10 rounded-full bg-(--color-bg-deep) border-8 border-(--color-brand-primary) z-10 shadow-2xl shadow-(--color-brand-primary)/40 animate-pulse hover:scale-110 transition-transform cursor-pointer"></div>
            <div className="absolute -top-14 opacity-100 bg-(--color-bg-surface) px-4 py-2 rounded-xl text-[10px] font-black text-(--color-brand-primary) shadow-2xl whitespace-nowrap border border-(--color-brand-primary)/30">
              CRITICAL HIGH RISK
            </div>
            <span className="mt-4 text-xs font-black text-(--color-text-bright) scale-125 uppercase tracking-tighter italic">12:00 AM</span>
            <span className="text-[10px] text-(--color-brand-primary) font-black uppercase tracking-widest mt-2 animate-pulse italic">Insulin Spike</span>
          </div>

          <div className="flex flex-col items-center group/node relative">
            <div className="w-7 h-7 rounded-full bg-(--color-bg-deep) border-4 border-(--color-brand-accent) z-10 shadow-xl shadow-(--color-brand-accent)/20 group-hover/node:scale-125 transition-transform duration-300"></div>
            <div className="absolute -top-12 opacity-0 group-hover/node:opacity-100 transition-all duration-300 bg-(--color-bg-surface) px-4 py-1.5 rounded-xl text-[10px] font-black text-(--color-brand-accent) shadow-2xl whitespace-nowrap border border-(--color-brand-accent)/20 translate-y-2 group-hover/node:translate-y-0">
              DANGER ZONE
            </div>
            <span className="mt-5 text-xs font-black text-(--color-text-bright) uppercase tracking-tighter italic">2:00 AM</span>
            <span className="text-[9px] text-(--color-text-dim)/40 font-black uppercase tracking-[0.2em] transform rotate-12 mt-1">Stress Max</span>
          </div>

           <div className="flex flex-col items-center group/node relative">
            <div className="w-7 h-7 rounded-full bg-(--color-brand-accent) border-4 border-black/20 z-10 shadow-xl group-hover/node:scale-125 transition-transform duration-300"></div>
             <div className="absolute -top-12 opacity-0 group-hover/node:opacity-100 transition-all duration-300 bg-(--color-bg-surface) px-4 py-1.5 rounded-xl text-[10px] font-black text-(--color-brand-accent) shadow-2xl whitespace-nowrap border border-(--color-brand-accent)/40 translate-y-2 group-hover/node:translate-y-0">
              DEEP SLEEP BLOCK
            </div>
            <span className="mt-5 text-xs font-black text-(--color-text-bright) uppercase tracking-tighter italic">4:00 AM</span>
            <span className="text-[9px] text-(--color-text-dim)/40 font-black uppercase tracking-[0.2em] transform rotate-12 mt-1">Blockage</span>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CircadianRiskTimeline;
