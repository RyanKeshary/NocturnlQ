import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Download, MoreHorizontal, TrendingUp } from 'lucide-react';

const riskDistributionData = [
  { name: 'Low Risk', value: 25, color: '#22c55e', desc: 'Balanced late-night habits.' },
  { name: 'Moderate Risk', value: 30, color: '#eab308', desc: 'Processed food & irregular timing.' },
  { name: 'High Risk', value: 28, color: '#ef4444', desc: 'Frequent late-night eating.' },
  { name: 'Critical', value: 17, color: '#7f1d1d', desc: 'Chronic circadian disruption.' },
];

const weeklyTrendData = [
  { day: 'Mon', risk: 45 }, { day: 'Tue', risk: 42 }, { day: 'Wed', risk: 58 },
  { day: 'Thu', risk: 52 }, { day: 'Fri', risk: 75 }, { day: 'Sat', risk: 88 }, { day: 'Sun', risk: 65 },
];

const PublicHealthDashboard = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* 1. NCD Risk Distribution Card */}
      <div className="glass-panel p-8 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-2xl font-black text-(--color-text-bright) uppercase tracking-tightest italic mb-1">NCD Risk Profile</h2>
            <p className="text-sm text-(--color-text-dim)/70 font-medium italic">Population-level categorization of circadian metabolic risk.</p>
          </div>
          <div className="flex space-x-3">
            <Download size={22} className="text-(--color-text-dim)/40 cursor-pointer hover:text-(--color-brand-primary) transition-colors" />
            <MoreHorizontal size={22} className="text-(--color-text-dim)/40 cursor-pointer hover:text-(--color-brand-primary) transition-colors" />
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-center gap-8">
          <div className="w-full h-72 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistributionData}
                  innerRadius={70}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {riskDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} className="outline-none" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-(--color-text-bright) tracking-tightest">12.4K</span>
              <span className="text-[10px] font-black text-(--color-brand-primary) uppercase tracking-widest italic">Core Entities</span>
            </div>
          </div>

          <div className="w-full space-y-4">
            {riskDistributionData.map((item, index) => (
              <div key={index} className="flex flex-col group/item p-2 rounded-xl hover:bg-(--color-brand-primary)/5 transition-all">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-3">
                    <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.2)]" style={{ backgroundColor: item.color }}></div>
                    <span className="text-[11px] font-black text-(--color-text-bright) uppercase tracking-widest italic">{item.name}</span>
                  </div>
                  <span className="text-xs font-black text-(--color-text-bright)">{item.value}%</span>
                </div>
                <p className="text-[9px] text-(--color-text-dim)/50 ml-5 leading-tight uppercase font-black italic tracking-wider">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Weekly NCD Risk Trend Card */}
      <div className="glass-panel p-8 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-black text-(--color-text-bright) uppercase tracking-tightest italic mb-1">Weekly Risk Trend</h2>
            <p className="text-sm text-(--color-text-dim)/70 font-medium italic">Temporal variability analysis across city-nodes.</p>
          </div>
          <div className="flex space-x-2">
             <div className="bg-(--color-brand-accent)/10 text-(--color-brand-accent) text-[10px] font-black px-4 py-1.5 rounded-xl border border-(--color-brand-accent)/20 flex items-center shadow-lg shadow-black/5 animate-pulse">
               <TrendingUp size={14} className="mr-2" /> WEEKEND SPIKE ACTIVE
             </div>
          </div>
        </div>

        <div className="bg-(--color-brand-primary)/5 p-4 rounded-2xl mb-8 border border-(--color-brand-primary)/10">
           <p className="text-xs text-(--color-brand-primary) font-black tracking-widest leading-relaxed italic uppercase">
             "Critical Alert: Night-food risk vectors optimize specifically on 0xFF (Fri/Sat) clusters."
           </p>
        </div>

        <div className="w-full h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-brand-primary)" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="var(--color-brand-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-glass-border)" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: 'var(--color-text-dim)', fontWeight: 900}} dy={15} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: 'var(--color-text-dim)', fontWeight: 900}} domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: '1px solid var(--color-glass-border)', 
                  backgroundColor: 'var(--color-bg-surface)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
                  color: 'var(--color-text-bright)'
                }}
                itemStyle={{ color: 'var(--color-text-bright)', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
              />
              <Area 
                type="monotone" 
                dataKey="risk" 
                stroke="var(--color-brand-primary)" 
                strokeWidth={4} 
                fillOpacity={1} 
                fill="url(#colorRisk)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};

export default PublicHealthDashboard;