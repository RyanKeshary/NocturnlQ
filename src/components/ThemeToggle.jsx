import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-9 w-16 items-center rounded-full bg-[#ea580c]/10 p-1 border border-[#ea580c]/20 hover:border-[#ea580c]/40 transition-all shadow-inner overflow-hidden cursor-pointer group"
      aria-label="Toggle Theme"
    >
      <motion.div
        animate={{ x: theme === 'light' ? 28 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[#ea580c] text-white shadow-lg"
      >
        {theme === 'light' ? <Sun size={14} strokeWidth={3} /> : <Moon size={14} strokeWidth={3} />}
      </motion.div>
      <div className="absolute inset-0 flex justify-between items-center px-2 pointer-events-none opacity-40">
        <Moon size={12} className={theme === 'dark' ? 'text-transparent' : 'text-[#ea580c]'} />
        <Sun size={12} className={theme === 'light' ? 'text-transparent' : 'text-[#ea580c]'} />
      </div>
      <div className="absolute inset-0 bg-[#ea580c]/5 group-hover:bg-[#ea580c]/10 transition-colors" />
    </button>
  );
};

export default ThemeToggle;
