import React, { useEffect, useRef } from 'react';
import { Activity, BarChart3, Target, ShieldCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const NeuralAnalytics = () => {
  const cards = [
    { title: 'Insulin Response', val: '94.2/100', desc: 'Real-time tracking of glycemic load variance during high-calorie late-night ingestion.', icon: <Activity className="text-(--color-brand-primary)" size={18} /> },
    { title: 'Meal Timing Node', val: '0.04 ms', desc: 'Mapping the synchronization of delivery windows with your internal biological clock.', icon: <BarChart3 className="text-(--color-brand-blue)" size={18} /> },
    { title: 'NCD Protection', val: 'Verified', desc: 'AI-driven defense mechanisms preventing long-term cardiovascular and diabetic risk clusters.', icon: <ShieldCheck className="text-(--color-brand-teal)" size={18} /> }
  ];

  const headerRef = useRef(null);
  const cardsWrapper = useRef(null);

  useScrollReveal(headerRef, { direction: 'up', duration: 0.8 });

  useEffect(() => {
    if (!cardsWrapper.current) return;
    const items = cardsWrapper.current.children;
    
    let ctx = gsap.context(() => {
      gsap.fromTo(items, 
        { opacity: 0, scale: 0.4 },
        {
          opacity: 1, 
          scale: 1, 
          stagger: 0.1, 
          duration: 0.7,
          ease: 'back.out(1.5)',
          scrollTrigger: { 
            trigger: cardsWrapper.current, 
            start: 'top 80%', 
            once: true 
          }
        }
      );
    }, cardsWrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section-padding bg-(--color-bg-deep) relative transition-all duration-700 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-(--color-brand-primary)/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-16">
           <div ref={headerRef} className="flex-1 space-y-7 group text-center lg:text-left" data-reveal>
              <div className="inline-flex items-center space-x-3 px-6 py-2 rounded-full bg-(--color-brand-primary)/5 border border-(--color-brand-primary)/10 text-(--color-brand-primary) text-fluid-small font-black uppercase tracking-[0.4em] italic shadow-inner">
                <Target size={14} className="group-hover:rotate-180 transition-transform duration-1000" />
                <span>Deep Data Architecture</span>
              </div>
              <h2 className="text-fluid-h2 font-black leading-none tracking-tighter italic uppercase text-(--color-text-bright)">
                Neural <br />
                <span className="text-(--color-brand-primary) not-italic">Health</span> <br />
                Analytics
              </h2>
              <p className="text-fluid-body text-(--color-text-dim)/80 font-bold leading-relaxed italic border-l-4 border-(--color-brand-primary)/30 pl-6 max-w-lg mx-auto lg:mx-0">
                Our self-evolving AI clusters extract deep biometric patterns from your evening environment, shielding your metabolism in real-time.
              </p>
           </div>
           
           <div ref={cardsWrapper} className="flex-1 grid gap-6 perspective-[1000px] w-full max-w-xl mx-auto lg:max-w-none">
              {cards.map((card, i) => (
                <div 
                   key={i}
                   className={`p-8 rounded-2xl glass-panel hover-glow cursor-default group/card border-(--color-border-soft) hover:border-(--color-brand-primary)/30`}
                >
                   <div className="flex justify-between items-start mb-6">
                      <div className="p-3 rounded-xl bg-(--color-bg-deep) shadow-inner border border-(--color-border-soft) group-hover/card:bg-(--color-brand-primary) group-hover/card:text-(--color-bg-deep) transition-all transform group-hover/card:rotate-0">
                         {card.icon}
                      </div>
                      <div className="flex flex-col items-end">
                         <span className="text-fluid-small font-black uppercase tracking-[0.3em] text-(--color-text-dim)/40 mb-2">INTELLIGENCE LOAD</span>
                         <span className="text-fluid-card font-black italic tracking-tightest text-(--color-text-bright) tabular-nums group-hover/card:scale-110 transition-transform">{card.val}</span>
                      </div>
                   </div>
                   <div className="space-y-3 pr-4 border-t border-(--color-border-soft) pt-6 border-dashed">
                      <h4 className="text-fluid-card font-black italic uppercase tracking-tighter text-(--color-text-bright) group-hover/card:text-(--color-brand-primary) transition-colors">{card.title}</h4>
                      <p className="text-fluid-body font-medium text-(--color-text-dim)/60 italic leading-relaxed tracking-tight group-hover/card:text-(--color-text-dim) transition-colors">{card.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default NeuralAnalytics;
