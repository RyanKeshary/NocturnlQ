import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Navbar Component for the Landing Page
 * Features glassmorphism, responsive navigation, and official branding.
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'PROCESS', href: '#process' },
    { name: 'SYSTEMS', href: '#systems' },
    { name: 'SECURITY', href: '#security' }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 border-b ${
          isScrolled 
            ? 'h-[72px] bg-[#0a0a0f]/90 backdrop-blur-xl border-white/5' 
            : 'h-[88px] bg-transparent border-transparent'
        }`}
      >
        <div className="container h-full flex items-center justify-between mx-auto px-6">
          {/* Left: Logo Section */}
          <div 
            className="flex items-center gap-4 cursor-pointer group z-110" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="relative">
              <img 
                src="/logo.png" 
                alt="NocturnIQ Logo" 
                className="h-10 w-auto transition-transform group-hover:scale-110 duration-500"
              />
              <div className="absolute inset-0 bg-orange-500/10 blur-xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="text-[16px] font-black tracking-[0.18em] uppercase leading-tight transition-colors text-white">
                NOCTURNIQ
              </span>
              <span className="text-[10px] tracking-[0.25em] text-orange-500 font-black uppercase">
                Night Health Defense
              </span>
            </div>
          </div>

          {/* Middle: Navigation */}
          <div className="hidden lg:flex items-center gap-[40px]">
            <div className="flex items-center gap-[30px]">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx + 0.5 }}
                  className={`group relative text-[11px] font-bold tracking-[0.14em] transition-colors uppercase flex items-center gap-2 ${
                    isScrolled 
                      ? 'text-white/50 hover:text-white' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-orange-500 transition-all group-hover:w-full" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right: Actions + Menu Toggle */}
          <div className="flex items-center gap-4 lg:gap-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:block"
            >
              <Link 
                to="/dashboard" 
                className="relative group h-[44px] flex items-center justify-center text-[12px] tracking-[0.18em] px-8 rounded-full overflow-hidden transition-all shadow-lg hover:shadow-orange-500/20"
              >
                <div className="absolute inset-0 bg-orange-600 group-hover:bg-orange-500 transition-colors" />
                <span className="relative text-white font-black uppercase flex items-center gap-3">
                  DASHBOARD
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14m-7-7 7 7-7 7"/>
                  </svg>
                </span>
              </Link>
            </motion.div>

            {/* Hamburger Menu Toggle (Mobile/Tablet) */}
            <button 
              className="lg:hidden z-[120] relative flex flex-col justify-center items-center gap-1.5 w-10 h-10 rounded-full bg-white/5 border border-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span 
                animate={isMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-white block rounded-full" 
              />
              <motion.span 
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-5 h-0.5 bg-white block rounded-full" 
              />
              <motion.span 
                animate={isMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-white block rounded-full" 
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-90 bg-[#0a0a0f]/98 backdrop-blur-2xl flex flex-col justify-center items-center gap-8 p-12 lg:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full max-w-sm">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-black tracking-widest text-white uppercase hover:text-orange-500 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <Link 
                to="/dashboard" 
                className="w-full h-14 bg-orange-600 text-white font-black tracking-widest rounded-full flex items-center justify-center uppercase shadow-xl hover:bg-orange-500 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                OPEN DASHBOARD
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
