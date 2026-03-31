import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceArea, AreaChart, Area 
} from 'recharts';
import { TrendingUp, AlertCircle, Activity, ArrowUpRight, ChevronRight, Zap } from 'lucide-react';

const trendData = [
  { week: 'W-11', risk: 42 }, { week: 'W-10', risk: 45 }, { week: 'W-9', risk: 48 },
  { week: 'W-8', risk: 46 }, { week: 'W-7', risk: 52 }, { week: 'W-6', risk: 50 },
  { week: 'W-5', risk: 55 }, { week: 'W-4', risk: 58 }, { week: 'W-3', risk: 62 },
  { week: 'W-2', risk: 60 }, { week: 'W-1', risk: 65 }, { week: 'Current', risk: 68 },
  // Projected
  { week: 'P+1', risk: 68, projected: 70 }, { week: 'P+2', projected: 72 }, { week: 'P+3', projected: 75 },
  { week: 'P+4', projected: 78 }, { week: 'P+5', projected: 82 }, { week: 'P+6', projected: 80 },
  { week: 'P+7', projected: 85 }, { week: 'P+8', projected: 88 }, { week: 'P+9', projected: 92 },
  { week: 'P+10', projected: 90 }, { week: 'P+11', projected: 95 }, { week: 'P+12', projected: 98 },
];

const predictionCards = [
  {
    title: "Hypertension",
    increase: "24%",
    zones: "Bandra, Andheri, Powai",
    status: "Critical",
    color: "#ef4444",
    sparkData: [30, 40, 35, 50, 45, 60, 75]
  },
  {
    title: "Insulin Resistance",
    increase: "18%",
    zones: "Colaba, Worli, Juhu",
    status: "High",
    color: "#f97316",
    sparkData: [20, 25, 30, 28, 35, 45, 52]
  },
  {
    title: "Obesity",
    increase: "12%",
    zones: "Malad, Chembur, Dadar",
    status: "Moderate",
    color: "#eab308",
    sparkData: [15, 20, 18, 22, 28, 32, 38]
  }
];

const TinySparkline = ({ data, color }) => (
  <div className="h-10 w-24">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data.map(v => ({ v }))}>
        <Area type="monotone" dataKey="v" stroke={color} fill={color} fillOpacity={0.1} strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

const NCDTrendForecasting = () => {
  return (
    <div className="glass-panel p-8 mt-12 bg-(--color-glass-bg) border-(--color-glass-border) backdrop-blur-xl relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-2 h-full bg-linear-to-b from-(--color-brand-primary) to-transparent opacity-50"></div>
      
      <div className="flex flex-col mb-10">
        <h2 className="text-3xl font-black text-(--color-text-bright) flex items-center uppercase italic tracking-tightest mb-2">
          <TrendingUp className="mr-4 text-(--color-brand-primary)" size={28} />
          NCD Risk Projection (Q2-2026)
        </h2>
        <p className="text-(--color-text-dim)/40 text-[10px] font-black uppercase tracking-[0.3em] italic">
          Neural-Net Forecaster: 94-Day Temporal Stability Mode
        </p>
      </div>

      <div className="h-[400px] w-full bg-(--color-bg-deep) p-6 rounded-4xl border border-(--color-glass-border) shadow-inner relative">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-glass-border)" />
            <XAxis 
              dataKey="week" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--color-text-dim)', fontSize: 10, fontWeight: 900 }} 
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: 'var(--color-text-dim)', fontSize: 10, fontWeight: 900 }} 
            />
            <Tooltip 
              contentStyle={{ 
                borderRadius: '16px', 
                border: '1px solid var(--color-glass-border)', 
                backgroundColor: 'rgba(10, 10, 15, 0.95)',
                backdropFilter: 'blur(12px)',
                color: 'var(--color-text-bright)'
              }}
            />
            <ReferenceArea 
              x1="Current" 
              x2="P+12" 
              fill="var(--color-brand-primary)" 
              fillOpacity={0.05} 
              label={{ position: 'top', value: 'Prediction Zone — Based on current ordering trends', fill: 'var(--color-brand-primary)', fontSize: 10, fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em' }}
            />
            <Line 
              type="monotone" 
              dataKey="risk" 
              stroke="var(--color-brand-primary)" 
              strokeWidth={4} 
              dot={{ r: 4, fill: 'var(--color-brand-primary)', strokeWidth: 0 }} 
              activeDot={{ r: 8, strokeWidth: 0 }}
            />
            <Line 
              type="monotone" 
              dataKey="projected" 
              stroke="var(--color-brand-primary)" 
              strokeWidth={4} 
              strokeDasharray="8 8" 
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {predictionCards.map((card, idx) => (
          <div key={idx} className="bg-(--color-bg-surface)/40 border border-(--color-glass-border) p-6 rounded-3xl hover:bg-(--color-bg-surface)/60 transition-all group/card relative">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-${card.status === 'Critical' ? 'red' : card.status === 'High' ? 'orange' : 'yellow'}-500/30 text-${card.status === 'Critical' ? 'red' : card.status === 'High' ? 'orange' : 'yellow'}-500 bg-${card.status === 'Critical' ? 'red' : card.status === 'High' ? 'orange' : 'yellow'}-500/10 mb-3 inline-block`}>
                  {card.status}
                </span>
                <h3 className="text-xl font-black text-(--color-text-bright) uppercase italic">{card.title}</h3>
              </div>
              <TinySparkline data={card.sparkData} color={card.color} />
            </div>

            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-3xl font-black text-(--color-text-bright) tracking-tighter">+{card.increase}</span>
              <span className="text-[10px] font-black text-(--color-brand-primary) uppercase tracking-widest italic opacity-60">Est. Growth</span>
            </div>

            <div className="bg-(--color-bg-deep) p-4 rounded-2xl mb-6">
              <p className="text-[9px] text-(--color-text-dim)/60 font-black uppercase tracking-widest mb-1 italic">High-Alert Clusters:</p>
              <p className="text-xs font-black text-(--color-text-bright)/80 uppercase tracking-tightest">{card.zones}</p>
            </div>

            <button className="w-full flex items-center justify-between p-4 bg-(--color-brand-primary)/10 hover:bg-(--color-brand-primary)/20 rounded-2xl transition-all border border-(--color-brand-primary)/20 group/btn">
              <span className="text-[10px] font-black text-(--color-brand-primary) uppercase tracking-widest italic">Expedite Deep Dive</span>
              <ChevronRight size={16} className="text-(--color-brand-primary) group-hover/btn:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NCDTrendForecasting;
