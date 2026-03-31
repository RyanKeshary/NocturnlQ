import React from 'react';
import { Activity, AlertTriangle, Clock, ThumbsUp } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

const KPICard = ({ title, value, subtext, icon, trend, isPositive, colorClass, data }) => (
  <div className={`glass-panel p-6 relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border-(--color-glass-border) group bg-(--color-glass-bg) backdrop-blur-xl`}>
    <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-[0.1] blur-xl transition-opacity group-hover:opacity-30 bg-linear-to-br ${colorClass}`}></div>
    <div className="flex justify-between items-start mb-6 relative z-10">
      <div>
        <h3 className="text-(--color-text-dim)/50 text-[10px] font-black uppercase tracking-widest mb-2 italic">{title}</h3>
        <p className="text-3xl font-black bg-clip-text text-transparent bg-linear-to-r from-(--color-text-bright) to-(--color-text-dim) italic tracking-tightest">{value}</p>
      </div>
      <div className={`p-3.5 rounded-2xl flex-shrink-0 bg-linear-to-br shadow-2xl shadow-black/30 border border-white/10 ${colorClass}`}>
        {icon}
      </div>
    </div>
    <div className="flex items-center justify-between relative z-10">
      <div className="flex items-center space-x-3">
        <span className={`text-sm font-black italic flex items-center ${isPositive ? 'text-(--color-brand-primary)' : 'text-(--color-brand-accent)'}`}>
          {trend}
        </span>
        <span className="text-(--color-text-dim)/30 text-[10px] font-black uppercase tracking-widest">{subtext}</span>
      </div>
      <div className="w-24 h-12 opacity-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line type="monotone" dataKey="v" stroke={isPositive ? 'var(--color-brand-primary)' : 'var(--color-brand-accent)'} strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const summaryData = [
  {
    title: "Top Health Risk",
    value: "Hypertension",
    subtext: "vs Last Week",
    trend: "+12.4%",
    isPositive: false,
    icon: <Activity size={24} className="text-white" />,
    colorClass: "from-red-600 to-red-400",
    data: [{ v: 30 }, { v: 45 }, { v: 40 }, { v: 55 }, { v: 50 }, { v: 68 }]
  },
  {
    title: "Most Ordered High-Risk",
    value: "Gourmet Burgers",
    subtext: "Peak: 12AM - 2AM",
    trend: "Node: Bandra",
    isPositive: true,
    icon: <AlertTriangle size={24} className="text-white" />,
    colorClass: "from-orange-600 to-orange-400",
    data: [{ v: 20 }, { v: 35 }, { v: 50 }, { v: 45 }, { v: 60 }, { v: 55 }]
  },
  {
    title: "Community Swaps",
    value: "12,482",
    subtext: "Total This Month",
    trend: "+18.2%",
    isPositive: true,
    icon: <ThumbsUp size={24} className="text-white" />,
    colorClass: "from-green-600 to-green-400",
    data: [{ v: 10 }, { v: 20 }, { v: 15 }, { v: 35 }, { v: 30 }, { v: 45 }]
  },
  {
    title: "City Alert Level",
    value: "CRITICAL",
    subtext: "Overall patterns",
    trend: "Action Req.",
    isPositive: false,
    icon: <Clock size={24} className="text-white" />,
    colorClass: "from-red-700 to-red-500",
    data: [{ v: 60 }, { v: 70 }, { v: 65 }, { v: 80 }, { v: 75 }, { v: 92 }]
  }
];

const KPICards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      {summaryData.map((card, idx) => (
        <KPICard 
          key={idx}
          title={card.title}
          value={card.value}
          subtext={card.subtext}
          icon={card.icon}
          trend={card.trend}
          isPositive={card.isPositive}
          colorClass={card.colorClass}
          data={card.data}
        />
      ))}
    </div>
  );
};

export default KPICards;
