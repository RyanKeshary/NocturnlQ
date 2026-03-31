import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, ArrowRight } from 'lucide-react';
import CtaParticles from './CtaParticles';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/motion';

const CTA = () => {
  const [headline, setHeadline] = useState('');
  const fullHeadline = "Unlock The NOCTURNAL Pulse";
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    let typed = false;
    let ctx = gsap.context(() => {
      // Container reveal
      gsap.fromTo(containerRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
            onEnter: () => {
              if (!prefersReducedMotion && !typed) {
                typed = true;
                let i = 0;
                const intv = setInterval(() => {
                  setHeadline(fullHeadline.slice(0, i + 1));
                  i++;
                  if (i >= fullHeadline.length) clearInterval(intv);
                }, 2000 / fullHeadline.length); // 2000ms total
              } else if (prefersReducedMotion && !typed) {
                typed = true;
                setHeadline(fullHeadline);
              }
            }
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-14 relative bg-(--color-bg-deep) transition-all duration-700 overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute top-0 left-0 w-full h-[120px] bg-linear-to-b from-transparent to-(--color-brand-primary)/10 blur-[100px] pointer-events-none" />
      
      <div 
        ref={containerRef}
        className="container px-4 md:px-8 py-10 md:py-14 rounded-[10px] bg-(--color-bg-surface) border border-(--color-glass-border) relative overflow-hidden group shadow-[0_40px_80px_rgba(0,0,0,0.5)] mx-auto max-w-[1140px]"
      >
        <CtaParticles />

        <div className="absolute inset-0 bg-linear-to-tr from-(--color-bg-deep) via-(--color-bg-deep)/80 to-transparent opacity-95 group-hover:opacity-80 transition-opacity pointer-events-none" />
        
        <div className="relative z-10 text-center space-y-8 pointer-events-none">
           <div className="w-16 h-16 mx-auto p-1.5 shadow-[0_0_30px_rgba(234,88,12,0.4)] relative">
              <img src="/logo.png" alt="NocturnIQ" className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(234,88,12,0.8)]" />
              <div className="absolute inset-0 rounded-full border border-(--color-brand-primary)/20 animate-ping-slow" />
           </div>

           <div className="space-y-4">
              <h2 className="text-[clamp(22px,3.5vw,42px)] font-black tracking-tightest leading-[0.85] uppercase italic text-(--color-text-bright) min-h-[1.5em] sm:min-h-[1em]">
                {headline || '\u00A0'}
              </h2>
              <div className="flex justify-center items-center gap-3">
                 <div className="h-1 w-8 bg-(--color-brand-primary) rounded-full shadow-[0_0_15px_var(--color-brand-primary)]" />
                 <p className="text-(--color-text-bright)/80 text-[14px] md:text-[16px] font-black italic tracking-tightest uppercase max-w-xl mx-auto">
                   Defending Your Biological Reality.
                 </p>
                 <div className="h-1 w-8 bg-(--color-brand-primary) rounded-full shadow-[0_0_15px_var(--color-brand-primary)]" />
              </div>
              <p className="text-(--color-text-dim)/50 text-[13px] md:text-[14px] font-medium max-w-2xl mx-auto leading-relaxed border-t border-(--color-glass-border) pt-4 border-dashed mt-2">
                Ready to secure your circadian footprint? Initialize the global defense protocol and join the world's most advanced health monitoring network.
              </p>
           </div>

           <div className="flex flex-wrap justify-center gap-4 pt-4 pointer-events-auto">
             <Link 
               to="/dashboard" 
               className="group relative flex items-center space-x-3 bg-(--color-text-bright) text-(--color-bg-deep) px-6 py-3 rounded-[4px] font-black text-[12px] transition-all hover:bg-(--color-brand-primary) hover:text-white shadow-xl hover:shadow-(--color-brand-primary)/40 active:scale-95 border border-transparent"
             >
               <span className="uppercase tracking-widest">Initialize Terminal</span>
               <div className="p-1 bg-(--color-bg-deep) text-white rounded-[4px] group-hover:bg-white group-hover:text-(--color-brand-primary) transition-all">
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </div>
             </Link>
             <button className="flex items-center space-x-3 bg-transparent border border-(--color-brand-primary)/30 text-(--color-text-bright) px-6 py-3 rounded-[4px] font-black text-[12px] hover:border-(--color-brand-primary) hover:bg-(--color-brand-primary)/5 transition-all group backdrop-blur-md italic tracking-widest">
               <span>Access Intel</span>
               <Target size={16} className="text-(--color-brand-primary) group-hover:rotate-45 transition-transform" />
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
