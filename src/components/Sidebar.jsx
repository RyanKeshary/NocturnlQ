import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ScanSearch, Utensils, ThumbsUp, Map, FileBarChart, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Risk Scanner', path: '/scanner', icon: <ScanSearch size={20} /> },
    { name: 'Food Analysis', path: '/food-analysis', icon: <Utensils size={20} /> },
    { name: 'Recommendations', path: '/recommendations', icon: <ThumbsUp size={20} /> },
    { name: 'Public Health', path: '/public-health', icon: <Map size={20} /> },
    { name: 'Reports', path: '/reports', icon: <FileBarChart size={20} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside className={`${isCollapsed ? 'w-24' : 'w-72'} glass-panel border-r border-(--color-glass-border) flex flex-col m-4 mr-0 z-50 hidden md:flex bg-(--color-glass-bg) backdrop-blur-xl transition-all duration-500 ease-in-out relative group h-[calc(100vh-2rem)]`}>
      
      {/* Collapse Toggle Button */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-24 w-6 h-6 rounded-full bg-(--color-brand-primary) text-white flex items-center justify-center shadow-lg border border-white/20 hover:scale-110 active:scale-95 transition-all z-20"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'space-x-4'} transition-all duration-500 shrink-0`}>
        <img 
          src="/logo.png" 
          alt="NocturnIQ Logo" 
          className="w-10 h-10 object-contain drop-shadow-[0_0_12px_rgba(234,88,12,0.5)]"
        />
        {!isCollapsed && (
          <motion.h1 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-black bg-clip-text text-transparent bg-linear-to-r from-(--color-brand-primary) via-(--color-brand-secondary) to-(--color-brand-accent) tracking-tightest uppercase italic whitespace-nowrap"
          >
            NocturnIQ
          </motion.h1>
        )}
      </div>
      
      <nav className={`flex-1 px-4 py-8 space-y-3 overflow-y-auto scrollbar-hide`}>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            title={isCollapsed ? item.name : ''}
            className={({ isActive }) =>
              `flex items-center ${isCollapsed ? 'justify-center' : 'space-x-4 px-5'} py-4 rounded-[1.25rem] transition-all duration-500 group/nav ${
                isActive
                  ? 'bg-linear-to-r from-(--color-brand-primary)/20 to-transparent border-l-4 border-(--color-brand-primary) shadow-[0_10px_30px_rgba(234,88,12,0.1)] text-(--color-brand-primary) font-black italic'
                  : 'text-(--color-text-dim)/50 hover:bg-(--color-brand-primary)/5 hover:text-(--color-text-bright)'
              }`
            }
          >
            <span className="opacity-80 group-hover/nav:scale-110 transition-transform shrink-0">{item.icon}</span>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -5 }} 
                animate={{ opacity: 1, x: 0 }}
                className="tracking-tight whitespace-nowrap"
              >
                {item.name}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>
      
      {!isCollapsed && (
        <div className="p-6 mt-auto shrink-0 border-t border-white/5 bg-white/1 shadow-[0_-10px_20px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] italic">System Core</span>
              <span className="text-[9px] font-mono text-green-500 font-black tracking-tighter uppercase italic">Nominal</span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 animate={{ x: [-100, 100] }} 
                 transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                 className="w-20 h-full bg-linear-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_8px_#f97316]" 
               />
            </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
