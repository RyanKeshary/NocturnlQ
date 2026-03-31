import React, { useEffect, useState, useRef } from 'react';

const CircadianRiskClock = () => {
  const [timeRotation, setTimeRotation] = useState(0);
  const cardRef = useRef(null);
  
  // Custom HUD depth effect based on hover without Three.js
  useEffect(() => {
    if (!cardRef.current) return;
    const el = cardRef.current;
    
    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 2;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 2;
      
      el.style.transform = `perspective(500px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`;
      
      const back = el.querySelector('.hud-layer-back');
      const mid = el.querySelector('.hud-layer-mid');
      const front = el.querySelector('.hud-layer-front');
      
      if(back) back.style.transform = `translateZ(0px)`;
      if(mid) mid.style.transform = `translateZ(10px)`;
      if(front) front.style.transform = `translateZ(24px)`;
    };
    
    const handleMouseLeave = () => {
      el.style.transform = 'perspective(500px) rotateX(0) rotateY(0)';
      Array.from(el.querySelectorAll('[class^="hud-layer-"]')).forEach(layer => {
        layer.style.transform = `translateZ(0px)`;
      });
    };
    
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const updateHand = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const rotation = ((hours + minutes / 60) * 15);
      setTimeRotation(rotation);
    };

    updateHand();
    const interval = setInterval(updateHand, 10000);
    return () => clearInterval(interval);
  }, []);

  const r = 70;
  const c = 2 * Math.PI * r;
  const riskLength = c * 0.25; 
  const safeLength = c * 0.75; 

  return (
    <div 
      ref={cardRef}
      className="relative flex flex-col items-center justify-center p-8 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-[12px] group"
      style={{ transformStyle: 'preserve-3d', transition: 'transform 0.4s easeOut' }}
    >
      {/* Background Panel */}
      <div className="hud-layer-back absolute inset-0 bg-linear-to-b from-transparent to-[rgba(234,88,12,0.05)] rounded-[12px] transition-transform duration-300 ease-out pointer-events-none" />
      
      {/* Mid Layer: The Clock */}
      <div className="hud-layer-mid relative w-[180px] h-[180px] flex items-center justify-center transition-transform duration-300 ease-out pointer-events-none will-change-transform">
        <svg width="180" height="180" viewBox="0 0 200 200" className="absolute inset-0">
          <defs>
            <linearGradient id="riskGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ea580c" />
              <stop offset="50%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>

          <circle cx="100" cy="100" r="90" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          
          <circle 
            cx="100" cy="100" r="70" fill="none" 
            stroke="rgba(255,255,255,0.06)" strokeWidth="3"
            strokeDasharray={`${safeLength} ${c}`} transform="rotate(-30 100 100)"
          />
          <circle 
            cx="100" cy="100" r="70" fill="none" stroke="url(#riskGrad)" 
            strokeWidth="6" strokeDasharray={`${riskLength} ${c}`}
            strokeLinecap="round" transform="rotate(-120 100 100)"
          />
          <circle cx="100" cy="100" r="3" fill="#ea580c" />
          
          <text x="100" y="45" fill="rgba(255,255,255,0.4)" fontSize="8" letterSpacing="0.15em" textAnchor="middle" fontWeight="bold">RISK WINDOW</text>
          <text x="120" y="24" fill="#ea580c" fontSize="9" fontWeight="bold" textAnchor="middle">PEAK</text>

          <g transform={`rotate(${timeRotation} 100 100)`} className="transition-transform duration-1000 ease-out">
            <line x1="100" y1="100" x2="100" y2="45" stroke="white" strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="45" r="2" fill="white" />
          </g>
        </svg>
      </div>

      {/* Front Layer: Hover pop metrics */}
      <div className="hud-layer-front relative z-10 flex flex-col items-center mt-6 transition-transform duration-300 ease-out pointer-events-none will-change-transform">
        <div className="flex gap-3">
          <div className="flex items-center gap-2 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-[20px] px-[10px] py-1 text-[10px] uppercase font-bold text-white tracking-widest mt-2 group-hover:bg-[#ea580c]/20 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ea580c]" />
            10PM – 4AM
          </div>
        </div>
        
        {/* Secret big numbers front layer only shows cleanly on hover */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
           <span className="text-4xl font-black italic text-transparent bg-clip-text bg-linear-to-b from-white to-white/10 drop-shadow-[0_0_20px_rgba(234,88,12,0.6)]">
             S-TIER
           </span>
        </div>
      </div>
      
      {/* Shine effect div */}
      <div className="shine absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-300 rounded-[12px]" />
    </div>
  );
};

export default CircadianRiskClock;
