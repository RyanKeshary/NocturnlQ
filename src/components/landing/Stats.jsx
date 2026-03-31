import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Users, Shield } from 'lucide-react';

const Stats = () => {
  const stats = [
    { label: 'Major Indian Cities', val: '24+', icon: <Target size={24} />, color: 'from-(--color-brand-primary) to-orange-400' },
    { label: 'Analysed Nightly Orders', val: '1.2M+', icon: <Zap size={24} />, color: 'from-orange-400 to-(--color-brand-accent)' },
    { label: 'Potential NCD Intercepts', val: '84k+', icon: <Users size={24} />, color: 'from-(--color-brand-accent) to-(--color-brand-secondary)' },
    { label: 'Prediction Fidelity', val: '94.2%', icon: <Shield size={24} />, color: 'from-(--color-brand-secondary) to-(--color-brand-primary)' }
  ];

  return (
    <section className="section-padding bg-(--color-bg-deep) relative border-y border-white/5 transition-all duration-700 overflow-hidden">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] scale-150 rotate-3" />
      
      <div className="container relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="text-center group perspective-[1000px] cursor-default flex flex-col items-center"
            >
              <div className="relative mb-8 flex justify-center items-center">
                 <div className={`absolute inset-0 bg-linear-to-tr ${stat.color} opacity-0 group-hover:opacity-10 rounded-full blur-[20px] transition-all scale-0 group-hover:scale-150 duration-700`} />
                 <div className={`touch-target mb-4 inline-flex p-5 md:p-6 rounded-2xl bg-(--color-bg-surface) text-(--color-brand-primary) border border-white/5 group-hover:border-(--color-brand-primary)/40 group-hover:scale-110 group-hover:bg-(--color-brand-primary) group-hover:text-white transition-all duration-500 shadow-xl relative z-10 rotate-3 group-hover:rotate-0`}>
                   {React.cloneElement(stat.icon, { size: 24 })}
                 </div>
              </div>
              <div className="relative flex flex-col items-center">
                <motion.h4 
                   className="text-fluid-h2 font-black tracking-tightest mb-4 tabular-nums italic group-hover:scale-105 transition-all text-(--color-text-bright) leading-none"
                >
                  {stat.val}
                </motion.h4>
                <div className="h-0.5 w-0 md:group-hover:w-16 bg-linear-to-r from-transparent via-(--color-brand-primary) to-transparent transition-all duration-700 rounded-full" />
                <p className="text-fluid-small font-black uppercase tracking-[0.4em] text-(--color-text-dim)/40 mt-4 group-hover:text-(--color-brand-primary) transition-colors leading-relaxed italic max-w-[150px]">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
