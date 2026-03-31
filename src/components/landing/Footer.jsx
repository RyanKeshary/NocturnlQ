import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';

/**
 * Footer Component
 * Refined and compact layout for the NocturnIQ landing page.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { title: "Systems", links: ["Terminal", "Scanner", "Global Map", "Security"] },
    { title: "Intel", links: ["Protocols", "Analysis", "Deep Data", "Privacy"] },
    { title: "Company", links: ["Mission", "Nodes", "Contact"] }
  ];

  return (
    <footer className="py-12 md:py-16 border-t border-white/5 bg-[#0c0604] transition-all duration-700">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Brand Section */}
        <div className="lg:col-span-5 space-y-6 flex flex-col items-center lg:items-start">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img 
              src="/logo.png" 
              alt="NocturnIQ" 
              className="h-8 w-auto transition-transform group-hover:scale-110" 
            />
            <span className="text-xl font-black tracking-widest text-white uppercase italic">NocturnIQ</span>
          </div>
          <p className="text-[13px] text-white/40 font-medium leading-relaxed max-w-sm border-l border-orange-500/20 pl-4 mx-auto lg:mx-0">
            Global Health Defense Infrastructure. Monitoring nocturnal biological signals to protect ecosystems through real-time metabolic tracking.
          </p>
          <div className="flex space-x-3 justify-center lg:justify-start pt-2">
            {[1, 2, 3].map(i => (
              <motion.div 
                key={i} 
                whileHover={{ y: -3, scale: 1.05 }}
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition-all cursor-pointer"
              >
                <Sparkles size={16} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Links Section */}
        <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
          {footerLinks.map((group, i) => (
            <div key={i} className="space-y-4 text-center md:text-left">
              <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500/80">{group.title}</h5>
              <ul className="space-y-2">
                {group.links.map(link => (
                  <li key={link}>
                    <a href="#" className="group flex items-center justify-center md:justify-start gap-1 text-[12px] font-bold text-white/30 hover:text-white transition-all uppercase tracking-wider">
                      {link}
                      <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-6 text-center">
        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/10 italic">
          &copy; {currentYear} NOCTURNIQ DEFENSE SYSTEM. ALL RIGHTS SECURED. ACCESS DENIED TO UNAUTHORIZED NODES.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-[9px] font-black uppercase tracking-[0.2em] text-white/10 italic">
          <a href="#" className="hover:text-orange-500 transition-colors">Privacy Vault</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Neural TOS</a>
          <a href="#" className="hover:text-orange-500 transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
