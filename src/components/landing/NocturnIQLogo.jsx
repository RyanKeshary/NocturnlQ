import React from 'react';
import { motion } from 'framer-motion';

/**
 * NocturnIQLogo Component
 * Renders a high-fidelity SVG logo inspired by the Night Health Defense mission.
 * Features a glowing crescent moon with an integrated heartbeat pulse line.
 */
const NocturnIQLogo = ({ className = "h-10 w-auto", animate = true }) => {
  return (
    <motion.svg
      viewBox="0 0 120 100"
      className={className}
      initial={animate ? { scale: 0.9, opacity: 0 } : {}}
      animate={animate ? { scale: 1, opacity: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <defs>
        <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <filter id="logoGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="bulbGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#FDE047" />
        </filter>
      </defs>

      {/* Crescent Moon - More refined, fuller crescent */}
      <path
        d="M60 10 A40 40 0 1 0 60 90 A30 30 0 1 1 60 10"
        fill="url(#moonGrad)"
        filter="url(#logoGlow)"
      />

      {/* Heartbeat Pulse Line - Integrating through the moon */}
      <motion.path
        d="M45 50 L60 50 L65 35 L70 65 L75 40 L80 60 L85 50 L105 50"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animate ? { pathLength: 0, opacity: 0 } : {}}
        animate={animate ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ 
          duration: 1.2, 
          delay: 0.3, 
          ease: "easeInOut" 
        }}
      />

      {/* Pulse Beacon / Glow Bulb */}
      <motion.circle
        cx="105"
        cy="50"
        r="4"
        fill="#FDE047"
        filter="url(#bulbGlow)"
        initial={animate ? { scale: 0, opacity: 0 } : {}}
        animate={animate ? { 
          scale: [1, 1.3, 1],
          opacity: [0.8, 1, 0.8],
          filter: [
            "drop-shadow(0 0 2px #FDE047)", 
            "drop-shadow(0 0 8px #FDE047)", 
            "drop-shadow(0 0 2px #FDE047)"
          ]
        } : {}}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />
    </motion.svg>
  );
};

export default NocturnIQLogo;
