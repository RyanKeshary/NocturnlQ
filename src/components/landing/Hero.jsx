import React, { useEffect, useRef } from 'react';
import { Target, Zap, Users, Shield } from 'lucide-react';
import BiologicalDefense3D from './BiologicalDefense3D';
import HeroParticles from './HeroParticles';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../../utils/motion';

const Hero = () => {
  const containerRef = useRef(null);
  const metabolicRef = useRef(null);
  const defenseRef = useRef(null);
  const taglineRef = useRef(null);
  const pillRef = useRef(null);
  const btnsRef = useRef(null);
  const rightColRef = useRef(null);
  const statsRowRef = useRef(null);
  const valsRef = useRef([]);

  const stats = [
    { label: 'Major Indian Cities', tgt: 24, suffix: '+', fmt: 'int', icon: <Target size={16} /> },
    { label: 'Analysed Nightly Orders', tgt: 1.2, suffix: 'M+', fmt: 'float', icon: <Zap size={16} /> },
    { label: 'Potential NCD Intercepts', tgt: 84, suffix: 'k+', fmt: 'int', icon: <Users size={16} /> },
    { label: 'Prediction Fidelity', tgt: 94.2, suffix: '%', fmt: 'pct', icon: <Shield size={16} /> }
  ];

  useEffect(() => {
    if (!containerRef.current) return;
    
    let ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        // Page load timeline
        const letters = metabolicRef.current.querySelectorAll('.char');
        gsap.fromTo(letters, 
          { opacity: 0, y: 60, rotateX: -40 },
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.03, duration: 0.6, ease: 'power3.out', delay: 0.2 }
        );
        gsap.fromTo(defenseRef.current, 
          { opacity: 0, y: 80 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.5, ease: 'power3.out' }
        );
        gsap.fromTo(taglineRef.current, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, delay: 0.8, ease: 'power3.out' }
        );
        gsap.fromTo(pillRef.current, 
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, delay: 1.0, duration: 0.5, ease: 'back.out(1.5)' }
        );
        
        const btns = btnsRef.current.children;
        gsap.fromTo(btns, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, stagger: 0.1, delay: 1.1, ease: 'power3.out' }
        );
        
        gsap.fromTo(rightColRef.current, 
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, delay: 0.9, duration: 0.8, ease: 'power3.out' }
        );

        // Stats pinning and counter
        let obj = { val: 0 };
        gsap.to(obj, {
          val: 1,
          scrollTrigger: {
            trigger: statsRowRef.current,
            start: 'top 80%',
            pin: true,
            pinSpacing: true,
            end: '+=180',
            once: true,
            onUpdate: (self) => {
              const p = self.progress;
              valsRef.current.forEach((el, i) => {
                if (!el) return;
                const s = stats[i];
                const current = p * s.tgt;
                if (s.fmt === 'int') el.innerText = Math.floor(current) + s.suffix;
                if (s.fmt === 'float') el.innerText = current.toFixed(1) + s.suffix;
                if (s.fmt === 'pct') el.innerText = current.toFixed(1) + s.suffix;
              });
            }
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative section-padding overflow-hidden border-b border-white/5">
      <HeroParticles />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 relative z-20">
            <div className="relative" style={{ perspective: '1000px' }}>
              <h1 className="font-black leading-[1.1] text-fluid-hero uppercase tracking-tighter">
                <span ref={metabolicRef} className="text-white block" style={{ transformStyle: 'preserve-3d' }}>
                  {"METABOLIC".split('').map((char, i) => (
                    <span key={i} className="char inline-block">{char}</span>
                  ))}
                </span>
                <span ref={defenseRef} className="text-[#ea580c] block">DEFENSE</span>
              </h1>
              <div className="absolute -inset-10 bg-(--color-brand-primary)/10 blur-[90px] -z-10 animate-pulse pointer-events-none" />
            </div>

            <div ref={pillRef} className="inline-flex items-center gap-2 bg-[rgba(234,88,12,0.1)] border border-[rgba(234,88,12,0.3)] rounded-full px-4 py-1.5 text-fluid-small text-[rgba(255,255,255,0.75)] tracking-wider">
              <div className="pulse-dot" />
              Mumbai NightScore — 54 / 100 · Moderate Risk
            </div>

            <p ref={taglineRef} className="text-fluid-body text-[rgba(255,255,255,0.6)] max-w-[500px] italic leading-relaxed font-medium">
              Late-night food orders in India are skyrocketing. We track the biologically dangerous 10 PM – 4 AM window to predict NCD risk — obesity, diabetes, and cardiovascular harm — across millions of delivery data signals.
            </p>

            <div ref={btnsRef} className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a 
                href="/dashboard" 
                className="touch-target h-[48px] px-8 rounded-lg bg-[#ea580c] text-white font-bold tracking-widest text-fluid-button hover:bg-white hover:text-[#ea580c] transition-all duration-300 uppercase shadow-lg shadow-orange-950/20"
              >
                INITIALIZE CORE
              </a>
            </div>
          </div>

          <div ref={rightColRef} className="flex justify-center items-center py-8 lg:py-0 scale-75 sm:scale-90 md:scale-100 transition-transform w-full max-w-[450px]">
            <BiologicalDefense3D />
          </div>
        </div>

        <div ref={statsRowRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 md:mt-24 relative z-30">
          {stats.map((stat, i) => (
            <div 
              key={i}
              className="flex flex-col items-center glass-panel p-6 hover-glow text-center border-white/5"
            >
              <div className="inline-flex p-3 rounded-xl bg-[rgba(234,88,12,0.1)] text-(--color-brand-primary) mb-4">
                {stat.icon}
              </div>
              <h4 
                ref={el => valsRef.current[i] = el}
                className="text-fluid-h2 font-black text-white italic tabular-nums leading-none mb-2"
              >
                0{stat.suffix}
              </h4>
              <p className="text-fluid-small font-black uppercase tracking-widest text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
