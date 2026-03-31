import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer } from 'recharts';
import { Users, Activity, ToggleLeft, ToggleRight, Flame, Fingerprint, Info } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const demographicData = [
  { 
    ageGroup: '18-25', 
    maleRisk: 88, 
    femaleRisk: 82, 
    maleVolume: 14500, 
    femaleVolume: 13200,
    topItems: ["Instant Ramen", "Energy Drinks", "Loaded Fries", "Boba Tea", "Burgers"] 
  },
  { 
    ageGroup: '26-35', 
    maleRisk: 76, 
    femaleRisk: 70, 
    maleVolume: 9800, 
    femaleVolume: 9100,
    topItems: ["Biryani", "Pizza", "Fried Chicken", "Shawarma", "Ice Cream"] 
  },
  { 
    ageGroup: '36-45', 
    maleRisk: 58, 
    femaleRisk: 52, 
    maleVolume: 4500, 
    femaleVolume: 4100,
    topItems: ["Indian Breads", "Rich Curries", "Pasta", "Sandwiches", "Milk Sweets"] 
  },
  { 
    ageGroup: '46+', 
    maleRisk: 42, 
    femaleRisk: 38, 
    maleVolume: 2100, 
    femaleVolume: 1800,
    topItems: ["South Indian Thali", "Traditional Snacks", "Soups", "Fresh Juice", "Tea/Coffee"] 
  },
];

const DemographicRiskChart = () => {
  const [viewMode, setViewMode] = useState('risk'); // 'risk' or 'volume'
  const [selectedAge, setSelectedAge] = useState(demographicData[0]);

  return (
    <div className="glass-panel p-8 mt-12 bg-(--color-glass-bg) border-(--color-glass-border) backdrop-blur-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-2 h-full bg-linear-to-b from-blue-500 to-transparent pointer-events-none opacity-50"></div>
      
      {/* Header and Callout */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-10 gap-6">
        <div>
          <h2 className="text-3xl font-black text-(--color-text-bright) flex items-center uppercase italic tracking-tightest mb-2">
            <Users className="mr-4 text-blue-500" size={28} />
            Demographic Risk Matrix
          </h2>
          <p className="text-(--color-text-dim)/40 text-[10px] font-black uppercase tracking-[0.3em] italic">
            Cross-sectional analysis by Age & Gender
          </p>
        </div>

        <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl flex items-start space-x-4 max-w-md shadow-lg shadow-blue-500/5">
          <Flame className="text-blue-500 shrink-0 mt-0.5" size={20} />
          <p className="text-sm font-bold text-blue-100 leading-snug">
            <span className="text-blue-400 font-black italic">GEN-Z ALERT:</span> 18-25 cohort is <span className="text-red-400 font-black underline decoration-red-400/50 underline-offset-4">40% more likely</span> to order ultra-processed food after midnight compared to the 36+ demographic.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        
        {/* Top: Chart Container */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between mb-8 bg-(--color-bg-deep) p-2 rounded-2xl border border-(--color-glass-border) shadow-inner w-full sm:w-80">
             {/* Toggle Switch */}
             <div className="flex items-center space-x-2 w-full">
                <button 
                  onClick={() => setViewMode('risk')}
                  className={`flex-1 py-3 px-6 rounded-xl text-xs font-black uppercase tracking-widest transition-all italic flex items-center justify-center ${
                    viewMode === 'risk' 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30 shadow-lg shadow-red-500/10' 
                      : 'text-(--color-text-dim)/50 hover:text-(--color-text-bright) hover:bg-(--color-bg-surface)'
                  }`}
                >
                  <Activity size={14} className="mr-2" /> Risk Score
                </button>
                <button 
                  onClick={() => setViewMode('volume')}
                  className={`flex-1 py-3 px-6 rounded-xl text-xs font-black uppercase tracking-widest transition-all italic flex items-center justify-center ${
                    viewMode === 'volume' 
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-lg shadow-blue-500/10' 
                      : 'text-(--color-text-dim)/50 hover:text-(--color-text-bright) hover:bg-(--color-bg-surface)'
                  }`}
                >
                  <Fingerprint size={14} className="mr-2" /> Order Volume
                </button>
             </div>
          </div>

          <div className="h-[400px] w-full bg-(--color-bg-deep) p-6 rounded-4xl border border-(--color-glass-border) shadow-inner">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={demographicData}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                barGap={8}
              >
                <defs>
                   <linearGradient id="colorMaleRisk" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#ef4444" stopOpacity={0.8}/>
                     <stop offset="100%" stopColor="#ef4444" stopOpacity={0.2}/>
                   </linearGradient>
                   <linearGradient id="colorFemaleRisk" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#f97316" stopOpacity={0.8}/>
                     <stop offset="100%" stopColor="#f97316" stopOpacity={0.2}/>
                   </linearGradient>
                   
                   <linearGradient id="colorMaleVol" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
                     <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.2}/>
                   </linearGradient>
                   <linearGradient id="colorFemaleVol" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                     <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-glass-border)" />
                <XAxis 
                  dataKey="ageGroup" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-text-dim)', fontSize: 12, fontWeight: 900 }} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--color-text-dim)', fontSize: 12, fontWeight: 900 }} 
                />
                <RechartsTooltip 
                  cursor={{ fill: 'var(--color-bg-surface)', opacity: 0.4 }}
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: '1px solid var(--color-glass-border)', 
                    backgroundColor: 'rgba(10, 10, 15, 0.9)',
                    backdropFilter: 'blur(12px)',
                    color: 'var(--color-text-bright)'
                  }}
                  itemStyle={{ fontWeight: 900, fontSize: '12px' }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: '20px', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }} 
                  iconType="circle"
                />
                
                {viewMode === 'risk' ? (
                  <>
                    <Bar dataKey="maleRisk" name="Male Risk" fill="url(#colorMaleRisk)" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="femaleRisk" name="Female Risk" fill="url(#colorFemaleRisk)" radius={[6, 6, 0, 0]} />
                  </>
                ) : (
                  <>
                    <Bar dataKey="maleVolume" name="Male Volume" fill="url(#colorMaleVol)" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="femaleVolume" name="Female Volume" fill="url(#colorFemaleVol)" radius={[6, 6, 0, 0]} />
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bottom: Secondary View - Top 5 items per age group */}
        <div className="flex flex-col">
          <div className="bg-(--color-bg-surface)/50 p-6 sm:p-8 rounded-4xl border border-(--color-glass-border) shadow-2xl">
            <h3 className="text-blue-500 font-black text-[12px] uppercase tracking-[0.3em] mb-6 flex items-center italic">
              <Info size={16} className="mr-3" /> Cohort Consumption Targets
            </h3>

            <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
               {demographicData.map((data) => (
                  <button
                    key={data.ageGroup}
                    onClick={() => setSelectedAge(data)}
                    className={`py-4 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                       selectedAge.ageGroup === data.ageGroup
                         ? 'bg-blue-500/20 border-blue-500/50 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                         : 'bg-(--color-bg-deep) border-(--color-glass-border) text-(--color-text-dim)/60 hover:border-blue-500/30'
                    }`}
                  >
                    Age {data.ageGroup}
                  </button>
               ))}
            </div>

            <div className="bg-(--color-bg-deep) p-6 sm:p-8 rounded-2xl border border-(--color-glass-border) shadow-inner flex flex-col md:flex-row gap-8 items-center md:items-start">
               {/* Selected Info display */}
               <div className="w-full md:w-1/3 flex flex-col justify-center border-b md:border-b-0 md:border-r border-(--color-glass-border)/50 pb-6 md:pb-0 md:pr-8 text-center md:text-left">
                 <p className="text-xs font-black uppercase tracking-widest italic text-(--color-text-dim)/60 mb-2">Selected Target</p>
                 <span className="text-white font-black italic text-4xl mb-6 inline-block">{selectedAge.ageGroup} Focus</span>
                 
                 <div className="bg-red-500/10 p-4 rounded-xl border border-red-500/20">
                   <p className="text-[10px] font-black tracking-widest italic mb-2 text-red-500 flex items-center justify-center md:justify-start">
                      <Flame size={14} className="mr-2" /> VULNERABILITY ALERT
                   </p>
                   <p className="text-sm font-bold text-(--color-text-bright) leading-tight">
                     At-risk items identified forming primary metabolic risk surface for this cohort.
                   </p>
                 </div>
               </div>
               
               {/* Items List */}
               <div className="w-full md:w-2/3">
                 <p className="text-xs font-black tracking-widest italic mb-4 text-(--color-text-bright) uppercase">
                    Top 5 High-Risk Foods Delivered Post-Midnight
                 </p>
                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="wait">
                      {selectedAge.topItems.map((item, idx) => (
                          <motion.li 
                            key={`${selectedAge.ageGroup}-${item}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            transition={{ duration: 0.3, delay: idx * 0.05 }}
                            className="text-sm font-medium text-(--color-text-bright) flex items-center bg-(--color-bg-surface)/40 px-4 py-3 rounded-lg border border-(--color-glass-border)/50 hover:bg-blue-500/10 hover:border-blue-500/30 transition-colors cursor-default"
                          >
                              <span className="text-xs font-black text-blue-500 mr-4 w-4">{idx + 1}.</span>
                              {item}
                          </motion.li>
                      ))}
                    </AnimatePresence>
                 </ul>
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default DemographicRiskChart;
