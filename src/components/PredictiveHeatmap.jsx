import React, { useState } from 'react';
import { Map, AlertTriangle, Activity, Zap, Info, ShieldAlert, Crosshair, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const mumbaiZones = [
  { id: 1, name: "Bandra", currentRisk: 92, status: "Critical", coords: { top: '55%', left: '35%' }, ncdIndex: 8.7, topItems: ["Gourmet Burgers", "Dessert Shakes", "Late-Night Wraps"], nightOrdersPercent: 45, intervention: "Nightlife Dietary Regulation" },
  { id: 2, name: "Andheri", currentRisk: 88, status: "Critical", coords: { top: '35%', left: '40%' }, ncdIndex: 8.4, topItems: ["Vada Pav", "Chinese Combos", "Energy Drinks"], nightOrdersPercent: 42, intervention: "Cloud Kitchen Health Mandates" },
  { id: 3, name: "Colaba", currentRisk: 78, status: "Moderate", coords: { top: '85%', left: '45%' }, ncdIndex: 7.2, topItems: ["Loaded Fries", "Ice Cream", "Rolls"], nightOrdersPercent: 30, intervention: "Tourist Zone Awareness" },
  { id: 4, name: "Powai", currentRisk: 85, status: "Critical", coords: { top: '40%', left: '60%' }, ncdIndex: 8.1, topItems: ["Biryani", "Pizza", "Fried Snacks"], nightOrdersPercent: 38, intervention: "Tech Hub Wellness Campaigns" },
  { id: 5, name: "Juhu", currentRisk: 65, status: "Moderate", coords: { top: '45%', left: '30%' }, ncdIndex: 6.5, topItems: ["Pav Bhaji", "Milkshakes", "Pancakes"], nightOrdersPercent: 25, intervention: "Coastal Monitoring" },
  { id: 6, name: "Dadar", currentRisk: 42, status: "Safe", coords: { top: '65%', left: '45%' }, ncdIndex: 4.5, topItems: ["Maharastrian Thali", "Misal Pav", "Tea"], nightOrdersPercent: 15, intervention: "Preventive Monitoring" },
  { id: 7, name: "Worli", currentRisk: 70, status: "Moderate", coords: { top: '70%', left: '40%' }, ncdIndex: 6.8, topItems: ["Seafood Fries", "Pasta", "Nachos"], nightOrdersPercent: 28, intervention: "Corporate Dietary Interventions" },
  { id: 8, name: "Malad", currentRisk: 55, status: "Safe", coords: { top: '25%', left: '35%' }, ncdIndex: 5.2, topItems: ["Frankies", "Juices", "Sandwiches"], nightOrdersPercent: 18, intervention: "Routine Health Screening" },
  { id: 9, name: "Goregaon", currentRisk: 40, status: "Safe", coords: { top: '20%', left: '40%' }, ncdIndex: 4.1, topItems: ["Dosa", "Fresh Juice", "Idli"], nightOrdersPercent: 12, intervention: "Preventive Monitoring" },
  { id: 10, name: "Chembur", currentRisk: 35, status: "Safe", coords: { top: '55%', left: '60%' }, ncdIndex: 3.8, topItems: ["Traditional Sweets", "Milk", "Fruits"], nightOrdersPercent: 10, intervention: "Maintain Existing Guidelines" },
];

const PredictiveHeatmap = () => {
  const [selectedZone, setSelectedZone] = useState(mumbaiZones[0]);

  const criticalCount = mumbaiZones.filter(z => z.status === 'Critical').length;
  const totalRisk = mumbaiZones.reduce((acc, z) => acc + z.currentRisk, 0);
  const criticalRisk = mumbaiZones.filter(z => z.status === 'Critical').reduce((acc, z) => acc + z.currentRisk, 0);
  const shareOfRisk = Math.round((criticalRisk / totalRisk) * 100);

  return (
    <div className="glass-panel p-8 mt-12 bg-(--color-glass-bg) border-(--color-glass-border) backdrop-blur-xl relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-2 h-full bg-linear-to-b from-(--color-brand-primary) to-transparent pointer-events-none"></div>
      
      {/* Summary Sentence */}
      <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start space-x-4 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
        <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={24} />
        <div>
          <h3 className="text-red-500 font-black text-xs uppercase tracking-widest italic mb-1">System Health Alert</h3>
          <p className="text-(--color-text-bright) font-medium text-sm leading-relaxed">
            <span className="text-red-500 font-bold">{criticalCount} Mumbai zones</span> are currently in <span className="text-red-500 font-bold underline decoration-red-500/50 underline-offset-4">CRITICAL</span> condition, representing <span className="text-red-500 font-bold">{shareOfRisk}%</span> of the city's total late-night metabolic risk.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        
        {/* Left: Interactive Visual Map */}
        <div className="flex-1 flex flex-col">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-3xl font-black text-(--color-text-bright) flex items-center uppercase italic tracking-tightest">
                <Map className="mr-4 text-(--color-brand-primary)" size={28} />
                Mumbai Zone Map
              </h2>
              <p className="text-(--color-text-dim)/40 text-[10px] font-black uppercase tracking-[0.3em] mt-2 italic">
                Active Node: LATE-NIGHT NCD TRACKING
              </p>
            </div>
            {/* Legend */}
            <div className="flex space-x-4 bg-(--color-bg-deep) p-3 rounded-xl border border-(--color-glass-border)">
               <div className="flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                 <span className="text-[10px] uppercase font-black text-red-500 italic">Critical</span>
               </div>
               <div className="flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
                 <span className="text-[10px] uppercase font-black text-orange-500 italic">Moderate</span>
               </div>
               <div className="flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                 <span className="text-[10px] uppercase font-black text-green-500 italic">Safe</span>
               </div>
            </div>
          </div>

          <div className="relative w-full h-[500px] flex-1 min-h-[500px] bg-(--color-bg-deep) rounded-[3rem] overflow-hidden border-2 border-(--color-glass-border) shadow-inner group/map">
            {/* Mock Map Background */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] invert dark:invert-0 pointer-events-none"></div>
            <div className="absolute inset-0 bg-linear-to-br from-(--color-brand-primary)/5 to-transparent pointer-events-none"></div>
            
            {/* Scan Animation Effect */}
            <motion.div 
              animate={{ y: [0, 500, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute w-full h-[2px] bg-linear-to-r from-transparent via-(--color-brand-accent) to-transparent z-10 opacity-30 shadow-[0_0_20px_var(--color-brand-accent)] pointer-events-none"
            />

            {/* Zone Hotspots */}
            {mumbaiZones.map((zone) => (
              <motion.div
                key={zone.id}
                initial={{ scale: 0.8 }}
                animate={{ scale: selectedZone.id === zone.id ? [1.1, 1.2, 1.1] : [0.9, 1.05, 0.9], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 4, repeat: Infinity, delay: zone.id * 0.3 }}
                onClick={() => setSelectedZone(zone)}
                className={`absolute cursor-pointer group/hotspot z-20 ${selectedZone.id === zone.id ? 'z-30' : ''}`}
                style={{ top: zone.coords.top, left: zone.coords.left }}
              >
                <div className={`w-12 h-12 rounded-full blur-xl transition-colors duration-1000 ${
                  zone.status === 'Critical' ? 'bg-red-500/40' : zone.status === 'Moderate' ? 'bg-orange-500/40' : 'bg-green-500/40'
                }`} />
                <div className={`absolute inset-0 w-12 h-12 rounded-full border-2 flex items-center justify-center font-black text-[10px] sm:text-xs transition-all duration-300 shadow-2xl flex-col ${
                  zone.status === 'Critical' 
                    ? 'border-red-500 text-red-500 bg-red-500/10 shadow-red-500/20' 
                    : zone.status === 'Moderate'
                    ? 'border-orange-500 text-orange-500 bg-orange-500/10 shadow-orange-500/20'
                    : 'border-green-500 text-green-500 bg-green-500/10 shadow-green-500/20'
                } ${selectedZone.id === zone.id ? 'scale-125 ring-4 ring-white/20 shadow-xl shadow-black/50' : ''} group-hover/hotspot:scale-125 group-hover/hotspot:ring-4 group-hover/hotspot:ring-white/20`}>
                  {selectedZone.id === zone.id ? <MapPin size={16} /> : zone.currentRisk}
                </div>
                {/* Tooltip */}
                <div className={`absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-black uppercase tracking-widest pointer-events-none transition-opacity duration-300 shadow-xl ${selectedZone.id === zone.id ? 'opacity-100' : 'opacity-0 group-hover/hotspot:opacity-100'}`}>
                   {zone.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: AI Predictive Analytics Panel */}
        <div className="lg:w-[400px] flex flex-col justify-start">
          <div className="bg-(--color-bg-surface)/50 rounded-[2.5rem] p-8 border border-(--color-glass-border) shadow-2xl relative overflow-hidden h-full flex flex-col">
            <div className="absolute -top-10 -right-10 p-8 opacity-5 text-(--color-brand-primary) pointer-events-none">
              <Activity size={200} />
            </div>
            
            <h3 className="text-(--color-brand-primary) font-black text-[10px] uppercase tracking-[0.3em] mb-8 flex items-center italic">
              <Crosshair size={16} className="mr-3" />
              Zone Detail Profiler
            </h3>

            <div className="space-y-6 flex-1 relative z-10">
              <div className="pb-4 border-b border-(--color-glass-border)/50">
                <p className="text-(--color-text-dim)/60 text-[10px] font-black uppercase tracking-widest italic mb-2">Selected Region</p>
                <div className="flex justify-between items-center">
                   <h4 className="text-3xl font-black text-(--color-text-bright) uppercase italic tracking-tightest leading-none truncate pr-4">{selectedZone.name}</h4>
                   <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest italic shadow-xl shrink-0 ${
                      selectedZone.status === "Critical" ? "bg-red-500/10 text-red-500 border border-red-500/20 shadow-red-500/10" : 
                      selectedZone.status === "Moderate" ? "bg-orange-500/10 text-orange-500 border border-orange-500/20 shadow-orange-500/10" : 
                      "bg-green-500/10 text-green-500 border border-green-500/20 shadow-green-500/10"
                   }`}>
                     {selectedZone.status}
                   </span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-(--color-bg-deep) p-5 rounded-2xl border border-(--color-glass-border) shadow-inner flex flex-col justify-center">
                  <p className="text-[9px] text-(--color-text-dim)/60 font-black uppercase tracking-widest mb-1.5">NCD Risk Index</p>
                  <div className="flex items-baseline space-x-1">
                     <p className={`text-4xl font-black italic tracking-tighter ${selectedZone.status === "Critical" ? "text-red-500" : selectedZone.status === "Moderate" ? "text-orange-500" : "text-green-500"}`}>
                       {selectedZone.ncdIndex}
                     </p>
                     <span className="text-[10px] text-(--color-text-dim)/40 font-black italic">/10</span>
                  </div>
                </div>
                <div className="bg-(--color-brand-primary)/5 p-5 rounded-2xl border border-(--color-brand-primary)/10 shadow-inner flex flex-col justify-center">
                  <p className="text-[9px] text-(--color-brand-primary) font-black uppercase tracking-widest mb-1.5">12AM-3AM Orders</p>
                  <p className="text-4xl font-black text-(--color-brand-primary) italic tracking-tighter">{selectedZone.nightOrdersPercent}%</p>
                </div>
              </div>

              {/* Items List */}
              <div className="bg-(--color-bg-deep) p-5 rounded-2xl border border-(--color-glass-border) shadow-inner">
                 <p className="text-[10px] font-black tracking-widest italic mb-4 text-(--color-text-bright) flex items-center uppercase">
                    <Zap size={14} className="mr-2 text-yellow-500" /> Top High-Risk Items
                 </p>
                 <ul className="space-y-2.5">
                    {selectedZone.topItems.map((item, idx) => (
                       <li key={idx} className="text-xs font-medium text-(--color-text-bright) flex items-center bg-(--color-bg-surface)/40 px-3 py-2 rounded-lg border border-(--color-glass-border)/50 hover:bg-(--color-bg-surface) transition-colors">
                          <span className="text-[10px] font-black text-(--color-text-dim)/40 mr-3 w-4">{idx + 1}.</span>
                          {item}
                       </li>
                    ))}
                 </ul>
              </div>

              {/* Intervention */}
              <div className="bg-blue-500/5 p-5 rounded-2xl border border-blue-500/20 shadow-inner bg-linear-to-br from-blue-500/10 to-transparent">
                 <p className="text-[10px] font-black tracking-widest italic mb-3 text-blue-400 flex items-center">
                    <ShieldAlert size={14} className="mr-2" /> RECOMMENDED INTERVENTION
                 </p>
                 <p className="text-sm font-bold text-blue-100 leading-snug">
                    {selectedZone.intervention}
                 </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveHeatmap;