import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldAlert, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';

/**
 * ToastContainer - Global popup system for active notifications.
 * Renders on top of all application components.
 */
const ToastContainer = () => {
  const { popups, removePopup } = useApp();

  return (
    <div className="fixed top-24 right-8 z-[200] flex flex-col gap-4 w-80 pointer-events-none">
      <AnimatePresence>
        {popups.map((popup) => (
          <motion.div
            key={popup.id}
            initial={{ x: 100, opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ x: 0, opacity: 1, scale: 1, rotate: 0 }}
            exit={{ x: 100, opacity: 0, scale: 0.8, rotate: -5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="pointer-events-auto relative group"
          >
            <div className="p-5 rounded-3xl border border-white/10 bg-[#150b07]/90 backdrop-blur-2xl shadow-3xl overflow-hidden relative">
              
              {/* Animated Glow Border */}
              <div className={`absolute inset-0 opacity-10 blur-xl ${
                popup.type === 'alert' ? 'bg-red-500' : 
                popup.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
              }`}></div>

              <div className="flex gap-4 relative z-10">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border border-white/5 ${
                  popup.type === 'alert' ? 'bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 
                  popup.type === 'success' ? 'bg-green-500/10 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-blue-500/10 text-blue-500'
                }`}>
                  {popup.type === 'alert' ? <ShieldAlert size={22} className="animate-pulse" /> : 
                   popup.type === 'success' ? <CheckCircle2 size={22} /> : <ShoppingBag size={22} />}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-[12px] font-black text-white italic uppercase tracking-tighter">{popup.title}</span>
                    <button 
                      onClick={() => removePopup(popup.id)}
                      className="text-white/20 hover:text-white transition-colors p-1"
                    >
                      <X size={14} />
                    </button>
                  </div>
                  <p className="text-[11px] text-white/50 leading-relaxed font-bold italic">{popup.message}</p>
                </div>
              </div>
              
              {/* Progress Bar (Auto-Dismiss visualization) */}
              <motion.div 
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 5, ease: 'linear' }}
                className={`absolute bottom-0 left-0 h-1 ${
                  popup.type === 'alert' ? 'bg-red-500' : 
                  popup.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
