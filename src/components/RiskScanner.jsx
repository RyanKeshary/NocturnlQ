import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, ShieldAlert, ShieldCheck, Flame, Moon, UtensilsCrossed, RefreshCw, Lightbulb, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

const RiskScanner = () => {
  const { addNotification } = useApp();
  const [foodItem, setFoodItem] = useState('Burger');
  const [orderTime, setOrderTime] = useState('01:30');
  const [orderFrequency, setOrderFrequency] = useState('3');
  const [isScanned, setIsScanned] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  // Real-time clock logic
  useEffect(() => {
    const updateTimeToNow = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      setOrderTime(`${hours}:${minutes}`);
    };

    updateTimeToNow(); // Set initial
    const timer = setInterval(updateTimeToNow, 60000); // Sync every minute
    return () => clearInterval(timer);
  }, []);

  const handleScan = async () => {
    setIsScanning(true);
    setIsScanned(false);
    
    try {
      // Backend API Call
      const response = await axios.post('http://localhost:5000/api/scan', {
        foodItem,
        orderTime,
        orderFrequency
      });
      
      const data = response.data;
      setScanResult(data);
      setIsScanned(true);

      // Trigger intelligence notification
      addNotification(
        data.riskScore > 70 ? 'alert' : 'success', 
        'Scan Protocol Complete', 
        `${foodItem} at ${orderTime} analysis: ${data.riskLabel} (${data.riskScore}/100)`
      );
    } catch (error) {
      console.error("Scanning failed:", error);
      addNotification('alert', 'Subsystem Error', 'Backend uplink failed. Scanner offline.');
    } finally {
      setIsScanning(false);
    }
  };


  const getScore = () => scanResult?.riskScore || 0;

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Input Form Area */}
      <div className="glass-panel p-8 lg:w-1/2 h-fit border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
        <h2 className="text-3xl font-black text-(--color-text-bright) mb-8 flex items-center tracking-tightest uppercase italic">
          <UtensilsCrossed className="mr-3 text-(--color-brand-primary)" size={28} />
          Node Analyzer
        </h2>
        
        <div className="space-y-6 mb-10">
          <div>
            <label className="block text-[10px] font-black text-(--color-brand-primary) mb-2 uppercase tracking-widest">Target Identifier</label>
            <div className="relative group">
              <input 
                type="text" 
                value={foodItem}
                onChange={e => setFoodItem(e.target.value)}
                className="w-full bg-(--color-bg-surface) border border-(--color-glass-border) rounded-2xl px-5 py-4 text-(--color-text-bright) focus:outline-none focus:ring-2 focus:ring-(--color-brand-primary)/40 transition-all font-bold placeholder-(--color-text-dim)/30"
                placeholder="Search food node (e.g. Burger)"
              />
              <Search className="absolute right-5 top-4.5 text-(--color-text-dim)/40 group-focus-within:text-(--color-brand-primary) transition-colors" size={22} />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
             <div>
               <label className="block text-[10px] font-black text-(--color-brand-primary) mb-2 uppercase tracking-widest">Scan Time</label>
                <div className="relative">
                  <input 
                    type="time" 
                    value={orderTime}
                    onChange={e => setOrderTime(e.target.value)}
                    className="w-full bg-(--color-bg-surface) border border-(--color-glass-border) rounded-2xl px-5 py-4 text-(--color-text-bright) font-bold"
                  />
                  <Clock className="absolute right-5 top-4.5 text-(--color-text-dim)/40 transition-all group-focus-within:text-(--color-brand-primary)" size={20} />
                </div>
             </div>
             <div>
               <label className="block text-[10px] font-black text-(--color-brand-primary) mb-2 uppercase tracking-widest">Cycle Frequency</label>
               <input 
                  type="number" 
                  value={orderFrequency}
                  onChange={e => setOrderFrequency(e.target.value)}
                  className="w-full bg-(--color-bg-surface) border border-(--color-glass-border) rounded-2xl px-5 py-4 text-(--color-text-bright) font-bold"
                  min="0"
                />
             </div>
          </div>
        </div>
        
        <button 
          onClick={handleScan}
          disabled={isScanning}
          className="w-full py-5 rounded-2xl bg-linear-to-r from-(--color-brand-primary) to-(--color-brand-accent) text-white font-black text-xl hover:shadow-2xl hover:shadow-(--color-brand-primary)/30 transition-all flex justify-center items-center uppercase tracking-widest italic group overflow-hidden relative"
        >
          <span className="relative z-10">{isScanning ? "Initializing Scan..." : 'Execute Risk Scan'}</span>
          <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
        </button>
      </div>

      {/* Results Area */}
      <div className={`glass-panel p-8 lg:w-1/2 flex flex-col justify-center transition-all duration-700 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl ${isScanned ? 'opacity-100 scale-100' : 'opacity-30 pointer-events-none'}`}>
        {!isScanned ? (
          <div className="text-center text-(--color-text-dim)/40 h-full flex flex-col items-center justify-center py-16">
            <ShieldCheck size={80} className="mb-6 text-(--color-text-dim)/20 animate-pulse" />
            <p className="max-w-[280px] mx-auto font-bold uppercase tracking-widest text-xs italic leading-relaxed">Awaiting input protocols... <br /> Scan to see circadian impact.</p>
          </div>
        ) : (
          <div className="animate-in slide-in-from-bottom-6 duration-700 space-y-8">
            {/* Risk Header */}
            <div className="space-y-2">
              <h3 className={`text-2xl font-black flex items-center uppercase italic tracking-tightest ${getScore() > 70 ? 'text-(--color-brand-accent)' : 'text-green-500'}`}>
                <ShieldAlert size={24} className="mr-3" />
                {scanResult?.riskLabel || 'Protocol Verified'}
              </h3>
              <p className="text-(--color-text-dim)/70 text-sm font-medium italic">{scanResult?.impactMessage || 'Metabolic impact based on timing.'}</p>
            </div>
            
            {/* Score & Timing Card */}
            <div className="flex items-center justify-between bg-(--color-bg-surface)/50 p-6 rounded-4xl border border-(--color-glass-border) shadow-inner relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-linear-to-b from-(--color-brand-primary) to-(--color-brand-accent)"></div>
              <div className="flex-1 space-y-4 text-sm z-10">
                <div className="flex justify-between border-b border-(--color-glass-border) pb-3 mr-8">
                  <span className="text-(--color-text-dim)/60 font-black uppercase tracking-widest text-[10px]">Node Class</span>
                  <span className="font-black text-(--color-text-bright) italic">{scanResult?.novaCategory || 'GEN-4'}</span>
                </div>
                <div className="flex justify-between border-b border-(--color-glass-border) pb-3 mr-8">
                  <span className="text-(--color-text-dim)/60 font-black uppercase tracking-widest text-[10px]">Temporal Risk</span>
                  <span className="font-black text-(--color-brand-primary) italic">{scanResult?.timingLevel || 'CRITICAL'}</span>
                </div>
              </div>
              
              <div className="relative w-32 h-32 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_8px_rgba(var(--color-brand-primary-rgb),0.3)]">
                  <circle cx="64" cy="64" r="50" stroke="var(--color-glass-border)" strokeWidth="12" fill="none" />
                  <circle 
                    cx="64" cy="64" r="50" 
                    stroke={getScore() > 70 ? 'var(--color-brand-accent)' : 'var(--color-brand-primary)'} 
                    strokeWidth="12" fill="none" 
                    strokeDasharray={2 * Math.PI * 50}
                    strokeDashoffset={(2 * Math.PI * 50) - (getScore() / 100) * (2 * Math.PI * 50)}
                    strokeLinecap="round"
                    className="transition-all duration-1500 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black leading-none text-(--color-text-bright) tracking-tighter">{getScore()}</span>
                  <span className="text-[10px] font-black text-(--color-text-dim)/40 uppercase mt-1 tracking-widest">Score</span>
                </div>
              </div>
            </div>

            {/* DUAL SUGGESTIONS SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Option 1: The Healthy Swap */}
              <div className="p-5 rounded-2xl bg-green-500/5 border border-green-500/10 hover:border-green-500/30 transition-all hover:bg-green-500/10 group/item">
                <div className="flex items-center space-x-3 mb-3 text-green-500 font-black">
                  <RefreshCw size={20} className="group-hover/item:rotate-180 transition-transform duration-700" />
                  <span className="text-[10px] uppercase tracking-[0.2em]">Intel-Swap</span>
                </div>
                <p className="text-[10px] text-green-500/60 font-black mb-1 uppercase tracking-widest italic">Try this node:</p>
                <p className="text-xl font-black text-(--color-text-bright) leading-tight italic">
                  {scanResult?.suggestions?.alternative || 'Grilled Options'}
                </p>
              </div>

              {/* Option 2: The Healthy Hack (Hard Craving) */}
              <div className="p-5 rounded-2xl bg-(--color-brand-primary)/5 border border-(--color-brand-primary)/10 hover:border-(--color-brand-primary)/30 transition-all hover:bg-(--color-brand-primary)/10 group/item">
                <div className="flex items-center space-x-3 mb-3 text-(--color-brand-primary) font-black">
                  <Lightbulb size={20} className="group-hover/item:scale-125 transition-transform" />
                  <span className="text-[10px] uppercase tracking-[0.2em]">Node-Hack</span>
                </div>
                <p className="text-[10px] text-(--color-brand-primary)/60 font-black mb-1 uppercase tracking-widest italic">Deflection Logic:</p>
                <p className="text-xs text-(--color-text-bright) font-black leading-relaxed italic">
                  {scanResult?.suggestions?.healthyHack || 'Customize your order to reduce risk.'}
                </p>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskScanner;