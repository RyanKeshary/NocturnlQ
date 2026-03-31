import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ChevronUp } from 'lucide-react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0, x: 20 }}
          whileHover={{ y: -5, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-12 right-12 z-50 p-4 rounded-2xl bg-(--color-bg-surface)/80 backdrop-blur-xl border border-(--color-brand-primary)/30 text-(--color-brand-primary) shadow-3xl group"
          aria-label="Scroll to top"
        >
          {/* Circular Progress Indicator */}
          <svg className="absolute inset-0 w-full h-full p-2.5 -rotate-90 pointer-events-none overflow-visible">
            <motion.circle 
              cx="50%" 
              cy="50%" 
              r="40%" 
              fill="none"
              stroke="var(--color-brand-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{
                pathLength: progress,
                filter: 'drop-shadow(0 0 4px var(--color-brand-primary))',
                opacity: 0.3
              }}
            />
          </svg>
          <ChevronUp size={24} strokeWidth={3} className="relative z-10 group-hover:scale-110 transition-transform" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
