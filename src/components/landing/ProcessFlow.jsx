import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, Zap, Activity } from 'lucide-react';

const ProcessFlow = () => {
  const steps = [
    {
      title: 'Neural Scanning',
      desc: 'System performs a real-time deep-scan of the biological request vector.',
      icon: <Search size={20} />,
      color: 'from-orange-500 to-orange-600'
    },
    {
      title: 'Risk Extraction',
      desc: 'AI models identify and isolate metabolic disruptions in the request stream.',
      icon: <Zap size={20} />,
      color: 'from-(--color-brand-primary) to-(--color-brand-secondary)'
    },
    {
      title: 'Deflection Protocol',
      desc: 'System applies automated deflection to stabilize your health baseline.',
      icon: <ShieldCheck size={20} />,
      color: 'from-red-500 to-red-600'
    }
  ];

  return (
    <section id="process" className="section-padding bg-(--color-bg-deep) relative transition-all duration-700">
      <div className="container relative z-10">
        <div className="text-center space-y-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-3 px-6 py-2 rounded-full bg-(--color-brand-primary)/10 border border-(--color-brand-primary)/20 text-(--color-brand-primary) text-fluid-small font-black uppercase tracking-[0.4em] italic shadow-inner"
          >
            <Activity size={14} className="animate-pulse" />
            <span>Operational Methodology</span>
          </motion.div>
          <h2 className="text-fluid-h2 font-black leading-none tracking-tighter italic text-(--color-text-bright) uppercase">
            Metabolic <br />
            <span className="text-(--color-brand-primary) not-italic">Deflection</span> <br />
            Protocol
          </h2>
          <div className="h-1.5 w-24 bg-(--color-brand-primary)/20 rounded-full mx-auto blur-[4px] mt-4" />
        </div>

        <div className="grid-responsive-3 relative">
          {/* Connecting Line (Dashed) */}
          <div className="absolute top-[32px] left-0 w-full h-px border-t-2 border-dashed border-white/5 hidden lg:block" />
          
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="relative group text-center space-y-6 glass-panel p-8 hover-glow border-white/5"
            >
              <div className={`w-16 h-16 mx-auto bg-linear-to-tr ${step.color} rounded-2xl p-0.5 shadow-xl relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                <div className="w-full h-full rounded-[inherit] bg-(--color-bg-deep) flex items-center justify-center text-(--color-brand-primary) group-hover:bg-transparent group-hover:text-white transition-all shadow-inner">
                   {step.icon}
                </div>
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-(--color-bg-surface) rounded-full border border-(--color-glass-border) flex items-center justify-center font-black text-xs shadow-lg group-hover:border-(--color-brand-primary) group-hover:text-(--color-brand-primary) transition-all">
                  0{i + 1}
                </div>
              </div>
              
              <div className="space-y-3 px-2">
                <h3 className="text-fluid-card font-black text-(--color-text-bright) italic uppercase tracking-tighter group-hover:text-(--color-brand-primary) transition-colors">{step.title}</h3>
                <p className="text-fluid-body text-(--color-text-dim)/60 leading-relaxed font-medium transition-colors mx-auto">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessFlow;
