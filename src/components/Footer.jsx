import React from 'react';
import { Mail, Globe, MessageSquare } from 'lucide-react';

/**
 * Dashboard Footer Component
 * Minimalist and compact footer for the operator dashboard.
 */
const Footer = () => {
  return (
    <footer className="mt-8 border-t border-white/5 pt-6 pb-8 px-4 md:px-8 text-center text-white/30 text-[10px]">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
        <div className="flex items-center space-x-3">
          <img src="/logo.png" alt="NocturnIQ" className="w-6 h-6 object-contain opacity-50" />
          <span className="font-black text-white/50 uppercase italic tracking-tightest">NocturnIQ</span>
          <span className="mx-2 text-white/10">|</span>
          <span className="font-medium text-orange-500/50 italic text-[9px]">© 2026 Night Intelligence AI</span>
        </div>
        
        <div className="flex space-x-8">
          <a href="#" className="font-black uppercase tracking-widest italic hover:text-orange-500 transition-all">Vault</a>
          <a href="#" className="font-black uppercase tracking-widest italic hover:text-orange-500 transition-all">Terms</a>
          <a href="#" className="font-black uppercase tracking-widest italic hover:text-orange-500 transition-all">Contact</a>
        </div>
        
        <div className="flex space-x-3">
          {[MessageSquare, Globe, Mail].map((Icon, idx) => (
            <a 
              key={idx}
              href="#" 
              className="p-2 rounded-lg bg-white/5 border border-white/5 hover:bg-orange-500/10 hover:text-orange-500 transition-all"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
      <div className="mt-8 opacity-20">
        <p className="text-[9px] font-black uppercase tracking-[0.4em] italic">
           "Predicting metabolic turbulence before it recalibrates your reality."
        </p>
      </div>
    </footer>
  );
};

export default Footer;
