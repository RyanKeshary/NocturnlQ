import React, { useEffect, useRef } from 'react';
import { Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import NcdGlobe from './NcdGlobe';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const DefenseNetwork = () => {
  const headerRef = useRef(null);
  const listRef = useRef(null);

  useScrollReveal(headerRef, { direction: 'left', duration: 0.8 });

  useEffect(() => {
    if (!listRef.current) return;
    const items = listRef.current.children;
    
    let ctx = gsap.context(() => {
      gsap.fromTo(items, 
        { opacity: 0, x: 40 },
        {
          opacity: 1, 
          x: 0,
          stagger: 0.15, 
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { 
            trigger: listRef.current, 
            start: 'top 85%', 
            once: true 
          }
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="systems" className="section-padding bg-(--color-bg-deep) relative transition-all duration-700 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-tr from-(--color-brand-primary)/5 via-transparent to-(--color-brand-accent)/5 pointer-events-none opacity-50" />
      
      <div className="container flex flex-col lg:flex-row gap-16 items-center relative z-10">
        
        {/* Visuals column */}
        <div className="flex-1 relative order-2 lg:order-1 perspective-[2000px] flex justify-center items-center h-[350px] sm:h-[450px] lg:h-[600px] w-full max-w-[600px] mx-auto">
           <NcdGlobe />
        </div>

        {/* Text & List column */}
        <div className="flex-1 space-y-10 order-1 lg:order-2 text-center lg:text-left translate-z-0">
          <div ref={headerRef} className="space-y-4" data-reveal>
             <p className="text-fluid-small font-black uppercase tracking-[0.4em] text-(--color-brand-primary) italic border-b border-(--color-brand-primary)/20 pb-2 inline-block">
               H.E.A.T 1.0 PROTECOL
             </p>
             <h2 className="text-fluid-h2 font-black leading-none tracking-tighter uppercase italic">
               INDIA <br />
               <span className="text-(--color-brand-primary)/80 not-italic">NCD</span> <br />
               RADAR
             </h2>
          </div>

          <div ref={listRef} className="space-y-4">
             {[
               { t: "App Ecosystem Sync", d: "Integrating live delivery signals from Swiggy and Zomato into our predictive metabolic engines.", c: "from-(--color-brand-primary) to-orange-400" },
               { t: "Circadian Intervention", d: "Alerts for high-calorie orders placed during the 10 PM - 4 AM biological danger window.", c: "from-orange-400 to-(--color-brand-accent)" },
               { t: "Unseen Delivery Data", d: "Mining untapped population-level signals of urban night-orders to forecast metabolic harm.", c: "from-(--color-brand-accent) to-(--color-brand-primary)" }
             ].map((item, id) => (
               <div 
                 key={id} 
                 className="flex flex-col sm:flex-row gap-4 items-center sm:items-start group cursor-default glass-panel p-5 hover-glow border-white/5"
               >
                  <div className={`mt-0.5 w-12 h-12 shrink-0 rounded-xl bg-linear-to-tr ${item.c} p-px shadow-sm transition-all duration-300`}>
                    <div className="w-full h-full rounded-[inherit] bg-(--color-bg-deep) flex items-center justify-center text-(--color-brand-primary) group-hover:bg-transparent group-hover:text-white transition-all">
                      <CheckCircle2 size={20} className="group-hover:scale-110 transition-transform" />
                    </div>
                  </div>
                  <div className="group-hover:translate-x-1 transition-transform duration-300">
                    <h4 className="text-fluid-card font-black mb-1 text-(--color-text-bright) italic uppercase tracking-tighter">{item.t}</h4>
                    <p className="text-fluid-body text-(--color-text-dim)/60 font-medium italic leading-relaxed max-w-sm">{item.d}</p>
                  </div>
               </div>
             ))}
          </div>

          <div className="pt-4 flex justify-center lg:justify-start">
            <Link 
              to="/dashboard" 
              className="touch-target group inline-flex items-center space-x-4 text-fluid-button font-black text-(--color-brand-primary) hover:text-(--color-text-bright) transition-all relative"
            >
              <div className="p-3 bg-(--color-brand-primary)/10 rounded-lg border border-(--color-brand-primary)/20 group-hover:bg-(--color-brand-primary) group-hover:text-white transition-all shadow-lg">
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <span className="uppercase tracking-widest group-hover:scale-105 transition-all">Explore The Perimeter</span>
              <div className="absolute bottom-[-8px] left-0 w-0 h-[2px] bg-(--color-brand-primary)/20 group-hover:w-full transition-all duration-500" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DefenseNetwork;
