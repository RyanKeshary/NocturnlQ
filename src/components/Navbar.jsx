import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, User, ShoppingBag, CheckCircle2, ShieldAlert, X, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import NocturnIQLogo from './landing/NocturnIQLogo';

/**
 * Dashboard Navbar Component
 * Maintains a high-fidelity "Command Center" aesthetic with the official logo.
 */
const Navbar = () => {
  const navigate = useNavigate();
  const [time, setTime] = React.useState(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }));
  const [showNotifications, setShowNotifications] = React.useState(false);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const notifications = [
    { id: 1, type: 'alert', title: 'High Glucose Spike', message: 'Detected after 10 PM. Protocol suggested.', time: '2m' },
    { id: 2, type: 'success', title: 'Task Completed', message: 'Metabolic sync with Swiggy node finished.', time: '15m' },
    { id: 3, type: 'info', title: 'System Update', message: 'NCD Prediction engine updated to v2.4.', time: '1h' },
  ];

  return (
    <header className="h-20 flex items-center justify-between px-8 py-4 z-100 backdrop-blur-3xl border-b border-white/5 bg-[#0c0604]/80 shadow-2xl shadow-black/50 transition-all duration-300 relative overflow-hidden">
      
      {/* Background Scanning Beam */}
      <motion.div 
        animate={{ x: ['100vw', '-100vw'] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 h-px w-full bg-linear-to-r from-transparent via-orange-500/10 to-transparent pointer-events-none"
      />

      <div className="flex items-center space-x-12 relative z-10">
        <Link to="/" className="flex items-center space-x-4 group">
            <NocturnIQLogo className="w-12 h-12 drop-shadow-[0_0_15px_rgba(234,88,12,0.4)]" />
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter uppercase leading-none text-white transition-all group-hover:tracking-widest">NocturnIQ</span>
              <span className="text-[9px] font-bold tracking-[0.4em] text-orange-500 uppercase opacity-60">Command Center</span>
            </div>
        </Link>

        {/* Dynamic Metadata Nodes */}
        <div className="hidden xl:flex items-center space-x-8 border-l border-white/10 pl-8">
           <div className="flex flex-col">
              <span className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Encrypted Link</span>
              <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]" />
                 <span className="text-[10px] font-mono text-white/60">NODE_7749_ACTIVE</span>
              </div>
           </div>
           <div className="flex flex-col">
              <span className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1">Signal Strength</span>
              <div className="flex items-center gap-1">
                 {[1,2,3,4,5].map(i => <div key={i} className={`h-2 w-0.5 rounded-full ${i <= 1 ? 'bg-orange-500' : 'bg-white/10'}`} />)}
              </div>
           </div>
        </div>
      </div>

      <div className="flex items-center space-x-8 relative z-10">
        {/* System Diagnostics */}
        <div className="hidden md:flex flex-col items-end pr-8 border-r border-white/10">
          <div className="flex items-center gap-2 mb-0.5">
            <Radio size={10} className="text-orange-500 animate-pulse" />
            <span className="text-orange-500 font-black text-[8px] tracking-[0.3em] uppercase">Nocturnal Sync</span>
          </div>
          <span className="font-mono text-[14px] font-bold tracking-widest tabular-nums text-white uppercase italic">{time}</span>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-3 rounded-2xl border border-white/5 bg-white/3 text-white/50 hover:bg-white/10 hover:text-orange-500 transition-all shadow-xl group"
            >
              <Bell size={18} className="group-hover:rotate-12 transition-transform" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-orange-500 rounded-full animate-pulse shadow-[0_0_10px_#f97316]"></span>
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-110" onClick={() => setShowNotifications(false)} />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9, y: 10, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10, rotate: 2 }}
                    className="absolute right-0 mt-6 w-80 rounded-3xl border border-white/5 bg-[#150b07]/95 backdrop-blur-2xl shadow-3xl z-120 overflow-hidden"
                  >
                    <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white italic">Intelligence Feed</h3>
                      <button onClick={() => setShowNotifications(false)} className="text-white/20 hover:text-white transition-colors"><X size={14} /></button>
                    </div>
                    <div className="max-h-96 overflow-y-auto p-2">
                      {notifications.map((n) => (
                        <motion.div 
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          key={n.id} 
                          className="p-4 rounded-2xl hover:bg-orange-500/5 transition-all cursor-pointer group mb-1"
                        >
                          <div className="flex gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/5 ${
                              n.type === 'alert' ? 'bg-red-500/10 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : 
                              n.type === 'success' ? 'bg-green-500/10 text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.1)]' : 'bg-blue-500/10 text-blue-500'
                            }`}>
                              {n.type === 'alert' ? <ShieldAlert size={18} /> : 
                               n.type === 'success' ? <CheckCircle2 size={18} /> : <ShoppingBag size={18} />}
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-1">
                                <span className="text-[11px] font-black text-white italic uppercase tracking-tighter">{n.title}</span>
                                <span className="text-[8px] font-bold text-white/20">{n.time} ago</span>
                              </div>
                              <p className="text-[10px] text-white/40 leading-relaxed font-bold italic">{n.message}</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    <div className="p-4 text-center bg-white/[0.01] border-t border-white/5">
                      <button className="text-[9px] font-black uppercase tracking-widest text-orange-500 hover:text-orange-400 transition-colors">Neural Interface Logs</button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/settings?tab=profile')}
            className="flex items-center gap-4 transition-all pr-5 pl-2 py-2 rounded-2xl bg-white/3 border border-white/5 hover:bg-white/10 hover:border-white/10 shadow-xl group"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-white/5 to-white/10 p-0.5 shadow-2xl relative z-10 overflow-hidden border border-white/20 flex items-center justify-center text-white/50 group-hover:text-orange-500 group-hover:border-orange-500/50 transition-all">
                <User size={20} className="opacity-80" />
              </div>
              <div className="absolute inset-0 bg-orange-500 rounded-full blur-md opacity-0 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <div className="flex flex-col items-start leading-none pr-2 text-left">
              <span className="text-[12px] font-black uppercase tracking-tighter text-white group-hover:text-orange-500 transition-colors italic">Ryan Keshary</span>
              <div className="flex items-center gap-2 mt-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                 <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">FC: MUMBAI</span>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

    </header>
  );
};

export default Navbar;
