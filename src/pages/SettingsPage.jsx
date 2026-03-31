import React, { useState } from 'react';
import { Bell, Shield, Smartphone, Moon, Database, Sun, Trash2, CheckCircle2, AlertCircle, User, Mail, MapPin, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';

/**
 * Toggle Switch Component
 */
const Toggle = ({ label, description, initialState = false }) => {
  const [enabled, setEnabled] = useState(initialState);
  return (
    <div className="flex items-center justify-between py-5 border-b border-white/5 last:border-0 group transition-all hover:bg-white/1 px-2 -mx-2 rounded-xl">
      <div className="max-w-[70%]">
        <p className="font-black text-white uppercase italic tracking-tightest mb-1 text-[13px] group-hover:text-orange-500/80 transition-colors">{label}</p>
        <p className="text-[10px] text-white/40 font-bold italic uppercase tracking-wider leading-relaxed">{description}</p>
      </div>
      <button 
        onClick={() => setEnabled(!enabled)}
        className={`w-14 h-7 rounded-full relative transition-all duration-500 focus:outline-none p-1 border border-white/10 ${
          enabled ? 'bg-orange-600 shadow-[0_0_20px_rgba(234,88,12,0.3)]' : 'bg-white/5'
        }`}
      >
        <motion.div 
          animate={{ x: enabled ? 28 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-5 h-full rounded-full bg-white shadow-2xl relative z-10 flex items-center justify-center overflow-hidden"
        >
           {enabled && <div className="w-1 h-1 rounded-full bg-orange-500 animate-pulse" />}
        </motion.div>
        
        {/* Track Glow */}
        <div className={`absolute inset-0 rounded-full transition-opacity duration-500 ${enabled ? 'opacity-100' : 'opacity-0'} bg-linear-to-r from-orange-500/20 to-orange-400/20`} />
      </button>
    </div>
  );
};

/**
 * Settings Page Component
 */
const SettingsPage = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'notifications';
  const [activeTab, setActiveTab] = useState(initialTab);

  React.useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const tabs = [
    { id: 'notifications', name: 'Alerts', icon: <Bell size={18} /> },
    { id: 'security', name: 'Security', icon: <Shield size={18} /> },
    { id: 'bridges', name: 'Bridges', icon: <Smartphone size={18} /> },
    { id: 'profile', name: 'Profile', icon: <User size={18} /> },
    { id: 'vault', name: 'Vault', icon: <Database size={18} /> },
  ];

  return (
    <div className="animate-in fade-in duration-500 max-w-6xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tightest mb-2 uppercase italic">
            Command <span className="text-orange-500 italic">Settings</span>
          </h1>
          <p className="text-white/40 text-sm font-medium italic uppercase tracking-widest">System parameters & hardware bridges</p>
        </div>
        

      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Tabs */}
        <div className="lg:col-span-1 space-y-2">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-5 py-4 rounded-xl transition-all flex items-center border ${
                activeTab === tab.id 
                  ? 'bg-orange-500/10 border-orange-500/30 text-orange-500 shadow-lg shadow-orange-500/5' 
                  : 'bg-transparent border-transparent text-white/40 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={`mr-4 ${activeTab === tab.id ? 'opacity-100' : 'opacity-40'}`}>{tab.icon}</span>
              <span className="font-black text-[11px] uppercase tracking-widest italic">{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {activeTab === 'notifications' && (
              <motion.div 
                key="notifications"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-8 border-white/5 bg-white/2"
              >
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                   <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                     <Bell size={20} />
                   </div>
                   <h2 className="text-xl font-black text-white tracking-tightest uppercase italic">Alert Protocols</h2>
                </div>
                <div className="space-y-2">
                  <Toggle label="Molecular Trigger Alerts" description="Receive real-time alerts for high-risk delivery requests." initialState={true} />
                  <Toggle label="Weekly Deflection Summary" description="Export a summarized report of your metabolic stability." initialState={true} />
                  <Toggle label="Alternative Intercepts" description="Overlay healthier deflection choices on food platforms." initialState={true} />
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div 
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-8 border-white/5 bg-white/2"
              >
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                   <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
                     <Shield size={20} />
                   </div>
                   <h2 className="text-xl font-black text-white tracking-tightest uppercase italic">Threat Thresholds</h2>
                </div>
                <div className="py-5 border-b border-white/5">
                  <label className="text-[10px] font-black text-white/40 uppercase tracking-widest italic block mb-3">Temporal Risk Horizon</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-[11px] font-black text-white uppercase tracking-wider outline-none focus:border-orange-500/50 appearance-none italic">
                    <option className="bg-[#0a0a0f]">DEFCON 4: After 23:00</option>
                    <option className="bg-[#0a0a0f]">DEFCON 3: After 00:00</option>
                    <option className="bg-[#0a0a0f]">DEFCON 2: After 01:00</option>
                  </select>
                </div>
                <Toggle label="Enforce NOVA Protocol" description="Automatic rejection flags for high-processing metabolic nodes." initialState={false} />
              </motion.div>
            )}

            {activeTab === 'bridges' && (
              <motion.div 
                key="bridges"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-8 border-white/5 bg-white/2"
              >
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                   <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                     <Smartphone size={20} />
                   </div>
                   <h2 className="text-xl font-black text-white tracking-tightest uppercase italic">Platform Bridges</h2>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-white/3 border border-white/5">
                     <div className="flex items-center">
                       <div className="w-12 h-12 bg-[#ea580c]/10 rounded-xl flex items-center justify-center mr-5 border border-[#ea580c]/20">
                         <img src="https://upload.wikimedia.org/wikipedia/commons/1/15/Swiggy_logo.svg" alt="Swiggy" className="h-5" />
                       </div>
                       <div>
                         <p className="font-black text-white uppercase italic tracking-tightest text-xs">Swiggy Node</p>
                         <p className="text-[9px] text-green-500 font-black flex items-center uppercase tracking-widest italic mt-1">
                           <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse"></span>
                           Active
                         </p>
                       </div>
                     </div>
                     <button className="px-5 py-2 text-[9px] text-white/30 hover:text-red-500 font-black uppercase tracking-widest italic transition-all bg-white/2 rounded-lg hover:bg-red-500/5 hover:border-red-500/20">Sever</button>
                  </div>
                  <div className="flex items-center justify-between p-5 rounded-2xl bg-white/3 border border-white/5">
                     <div className="flex items-center">
                       <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mr-5 border border-white/10 grayscale opacity-40">
                         <span className="font-serif italic font-black text-xl text-white tracking-tighter">Z</span>
                       </div>
                       <div>
                         <p className="font-black text-white/40 uppercase italic tracking-tightest text-xs">Zomato Node</p>
                         <p className="text-[9px] text-white/20 font-black uppercase tracking-widest italic mt-1">Offline</p>
                       </div>
                     </div>
                     <button className="px-6 py-2.5 bg-orange-500 text-white text-[9px] font-black uppercase tracking-widest italic rounded-lg hover:bg-orange-400 transition-all shadow-lg active:scale-95">Link</button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div 
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-8 border-white/5 bg-white/2"
              >
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                   <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                     <User size={20} />
                   </div>
                   <h2 className="text-xl font-black text-white tracking-tightest uppercase italic">Field Officer Profile</h2>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 mb-10">
                  <div className="relative group">
                    <div className="w-32 h-32 rounded-4xl bg-linear-to-br from-white/5 to-white/10 border border-white/20 flex items-center justify-center text-white/50 shadow-2xl relative z-10 overflow-hidden group-hover:text-orange-500 group-hover:border-orange-500/50 transition-all duration-500">
                      <User size={64} className="opacity-80" />
                    </div>
                    <div className="absolute inset-0 bg-orange-500 blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <label className="text-[9px] font-black text-white/20 uppercase tracking-widest block mb-1">Full Name</label>
                        <p className="text-sm font-black text-white uppercase italic">Ryan Keshary</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <label className="text-[9px] font-black text-white/20 uppercase tracking-widest block mb-1">Rank</label>
                        <p className="text-sm font-black text-orange-500 uppercase italic">Field Commander</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40"><Mail size={16} /></div>
                      <div className="flex-1">
                        <label className="text-[9px] font-black text-white/20 uppercase tracking-widest block">Neural ID</label>
                        <p className="text-xs font-bold text-white/80">ryankeshary@gmail.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 flex items-center gap-4">
                    <MapPin className="text-blue-500" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-white uppercase italic">Deployment</p>
                      <p className="text-xs font-bold text-white/60">Mumbai Node</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-purple-500/5 border border-purple-500/10 flex items-center gap-4">
                    <Activity className="text-purple-500" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-white uppercase italic">Sync Rate</p>
                      <p className="text-xs font-bold text-white/60">98.4% Precise</p>
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-green-500/5 border border-green-500/10 flex items-center gap-4">
                    <CheckCircle2 className="text-green-500" size={20} />
                    <div>
                      <p className="text-[10px] font-black text-white uppercase italic">Clearance</p>
                      <p className="text-xs font-bold text-white/60">Level 5 (Elite)</p>
                    </div>
                  </div>
                </div>

                <button className="w-full py-4 rounded-2xl bg-orange-500 text-white font-black uppercase tracking-widest italic shadow-xl shadow-orange-500/20 hover:bg-orange-400 transition-all active:scale-98">
                  Update Protocol Credentials
                </button>
              </motion.div>
            )}

            {activeTab === 'vault' && (
              <motion.div 
                key="vault"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-panel p-8 border-white/5 bg-white/2"
              >
                <div className="flex items-center gap-4 mb-8 border-b border-white/5 pb-6">
                   <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500">
                     <Database size={20} />
                   </div>
                   <h2 className="text-xl font-black text-white tracking-tightest uppercase italic">Data Management</h2>
                </div>
                <div className="space-y-6">
                  <div className="p-6 rounded-2xl bg-orange-500/5 border border-orange-500/10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <AlertCircle className="text-orange-500" size={18} />
                        <span className="text-[11px] font-black text-white uppercase tracking-widest italic">Protocol Wipe</span>
                      </div>
                      <span className="text-[9px] font-black text-orange-500/60 uppercase italic">Irreversible</span>
                    </div>
                    <p className="text-[10px] text-white/40 font-medium italic uppercase tracking-wider mb-5">Permanently delete all locally stored metabolic logs and prediction history.</p>
                    <button className="flex items-center gap-2 text-orange-500 hover:text-red-500 transition-colors font-black text-[10px] uppercase tracking-widest italic">
                      <Trash2 size={14} /> Initialize Purge
                    </button>
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-green-500/5 border border-green-500/10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-green-500" size={18} />
                        <span className="text-[11px] font-black text-white uppercase tracking-widest italic">Cloud Sync</span>
                      </div>
                      <span className="text-[9px] font-black text-green-500/60 uppercase italic">Encrypted</span>
                    </div>
                    <p className="text-[10px] text-white/40 font-medium italic uppercase tracking-wider mb-5">Synchronize with the neural health cloud for cross-device metabolic monitoring.</p>
                    <button className="bg-green-500 text-white px-6 py-2.5 rounded-lg font-black text-[10px] uppercase tracking-widest italic shadow-lg hover:bg-green-400 transition-all">Manual Sync</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
