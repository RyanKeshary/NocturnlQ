import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { weeklyUserRisk, foodCategoryDistribution } from '../data/userAnalyticsData';

const WeeklyAnalytics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
      {/* Weekly Risk Trend Line Chart */}
      <div className="glass-panel p-8 lg:col-span-2 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
        <h2 className="text-xl font-black text-(--color-text-bright) mb-6 tracking-tightest uppercase italic">Weekly Risk vs Recommended</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyUserRisk} margin={{ top: 10, right: 30, left: -20, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-glass-border)" vertical={false} />
              <XAxis dataKey="day" stroke="var(--color-text-dim)" fontSize={11} tickLine={false} axisLine={false} tick={{ fontWeight: 700 }} />
              <YAxis stroke="var(--color-text-dim)" fontSize={11} tickLine={false} axisLine={false} tick={{ fontWeight: 700 }} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: '1px solid var(--color-glass-border)', 
                  backgroundColor: 'var(--color-bg-surface)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                  color: 'var(--color-text-bright)'
                }}
                itemStyle={{ color: 'var(--color-text-bright)', fontWeight: 900, fontSize: '12px' }}
                cursor={{ stroke: 'var(--color-brand-primary)', strokeWidth: 1, strokeDasharray: '4 4' }} 
              />
              <Legend iconType="rect" align="right" verticalAlign="top" wrapperStyle={{ paddingBottom: '20px', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px' }} />
              <Line type="monotone" name="Core Risk" dataKey="score" stroke="var(--color-brand-primary)" strokeWidth={4} dot={{ r: 5, strokeWidth: 2, fill: 'var(--color-bg-deep)' }} activeDot={{ r: 8, strokeWidth: 0, fill: 'var(--color-brand-primary)' }} />
              <Line type="monotone" name="Standard" dataKey="recommended" stroke="var(--color-text-dim)" strokeWidth={2} strokeDasharray="10 10" dot={false} opacity={0.4} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Food Category Donut Chart */}
      <div className="glass-panel p-8 border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl">
        <h2 className="text-xl font-black text-(--color-text-bright) mb-6 tracking-tightest uppercase italic">Unhealthy Causes</h2>
        <div className="h-64 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={foodCategoryDistribution}
                innerRadius={65}
                outerRadius={85}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {foodCategoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} className="hover:opacity-80 transition-opacity outline-none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: '1px solid var(--color-glass-border)', 
                  backgroundColor: 'var(--color-bg-surface)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                  color: 'var(--color-text-bright)'
                }}
                itemStyle={{ color: 'var(--color-text-bright)', fontWeight: 900 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-black text-(--color-text-bright) tracking-tightest">12K</span>
            <span className="text-[10px] font-black text-(--color-brand-primary) uppercase tracking-widest italic">NODES</span>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3">
          {foodCategoryDistribution.map(cat => (
             <div key={cat.name} className="flex items-center space-x-3 p-2 rounded-xl hover:bg-(--color-brand-primary)/5 transition-colors">
               <span className="w-2.5 h-2.5 rounded-full shadow-lg" style={{ backgroundColor: cat.fill }}></span>
               <span className="text-(--color-text-dim) text-[10px] font-black uppercase tracking-wider">{cat.name}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeeklyAnalytics;
