import React, { useEffect, useRef } from 'react';
import { Zap, Moon, Activity } from 'lucide-react';
import RiskCube from './RiskCube';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useTilt } from '../../hooks/useTilt';

const FeatureCard = ({ f }) => {
  const cardRef = useRef(null);
  useTilt(cardRef);

  return (
    <div 
      ref={cardRef}
      className={`feature-card group p-5 rounded-[10px] bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)] transition-all duration-300 relative overflow-hidden ${f.accent} will-change-transform`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-(--color-brand-primary)/5 to-transparent blur-[50px] group-hover:from-(--color-brand-primary)/15 transition-all duration-700 pointer-events-none translate-z-px" />
      <div className="shine absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-300 translate-z-[2px]" />
      
      <div className={`${f.color} w-12 h-12 rounded-[10px] flex items-center justify-center mb-6 shadow-[0_10px_20px_rgba(0,0,0,0.3)] relative translate-z-[12px]`}>
        <span className="relative z-10">{f.icon}</span>
      </div>
      
      <h3 className="text-[18px] font-black mb-3 tracking-tight text-white group-hover:text-(--color-brand-primary) transition-colors italic leading-tight translate-z-[8px]">{f.title}</h3>
      <p className="text-[rgba(255,255,255,0.5)] md:text-[13px] text-[13px] leading-relaxed font-medium transition-colors translate-z-[4px]">
         {f.desc}
      </p>
      
      <div className="mt-5 pt-5 border-t border-white/5 flex items-center group-hover:border-(--color-brand-primary)/20 transition-all translate-z-[6px]">
        <span className="text-[10px] font-black uppercase text-(--color-brand-primary) transition-all">Live Diagnostics</span>
        <div className="ml-auto w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-white/30 group-hover:border-(--color-brand-primary) group-hover:text-(--color-brand-primary) transition-all">
           <Activity size={12} />
        </div>
      </div>
    </div>
  );
};

const CoreProtocol = () => {
  const protocols = [
    { title: 'Delivery Ingestion', desc: 'Tracking Swiggy/Zomato peak delivery spikes (10 PM – 4 AM) across major Indian urban hubs in real-time.', icon: <Zap className="text-white" size={24} />, color: 'bg-[#ea580c]', accent: 'group-hover:shadow-[0_0_20px_#ea580c]/50' },
    { title: 'NCD Prediction', desc: 'Correlating late-night ultra-processed food consumption with Type 2 Diabetes and Hypertension risks.', icon: <Moon className="text-white" size={24} />, color: 'bg-[#f59e0b]', accent: 'group-hover:shadow-[0_0_20px_#f59e0b]/50' },
    { title: 'Public Health Map', desc: 'Aggregating population-level metabolic harm data to identify critical NCD high-risk zones across India.', icon: <Activity className="text-white" size={24} />, color: 'bg-[#dc2626]', accent: 'group-hover:shadow-[0_0_20px_#dc2626]/50' }
  ];

  const headerRef = useRef(null);
  useScrollReveal(headerRef, { direction: 'up', duration: 0.8 });

  const cardsWrapper = useRef(null);

  useEffect(() => {
    if (!cardsWrapper.current) return;
    const cards = cardsWrapper.current.querySelectorAll('.feature-card');
    
    let ctx = gsap.context(() => {
      gsap.fromTo(cards, 
        { opacity: 0, y: 50, rotateY: -12 },
        {
          opacity: 1, 
          y: 0, 
          rotateY: 0,
          transformOrigin: 'left center',
          stagger: 0.15, 
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: { 
            trigger: cardsWrapper.current, 
            start: 'top 78%', 
            once: true 
          }
        }
      );
    }, cardsWrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section id="intelligence" className="section-padding relative overflow-hidden bg-(--color-bg-deep) transition-all duration-700">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-linear-to-b from-(--color-brand-primary)/5 to-transparent pointer-events-none" />
      
      <div className="container relative z-10">
        <div ref={headerRef} className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-16 relative" data-reveal>
          <div className="max-w-2xl space-y-6">
             <div 
               className="h-1.5 w-24 bg-(--color-brand-primary) rounded-full shadow-[0_0_15px_var(--color-brand-primary)]" 
             />
             <h2 className="text-fluid-h2 font-black leading-tight uppercase italic tracking-tighter">
               CORE <br />
               <span className="text-(--color-brand-primary) not-italic group relative inline-block">
                 PROTOCOL
                 <div className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-2 md:h-3 bg-(--color-brand-primary)/20 blur-sm" />
               </span>
             </h2>
             <p className="text-fluid-body text-(--color-text-dim)/60 font-bold leading-relaxed border-l-4 border-(--color-glass-border) pl-6">
               NocturnIQ is not just a tool; it's a global defense architecture against nocturnal health vulnerabilities.
             </p>
          </div>
          <div 
            className="flex-1 hidden lg:flex justify-end pr-10" 
          >
             <RiskCube />
          </div>
        </div>

        <div ref={cardsWrapper} className="grid-responsive-3 relative" style={{ perspective: '1200px' }}>
          {protocols.map((f, i) => (
            <FeatureCard key={i} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreProtocol;
