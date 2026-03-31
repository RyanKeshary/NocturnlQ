import React from 'react';
import { Download, FileText, Share2, BarChart2, Calendar, ShieldCheck } from 'lucide-react';

const ReportCard = ({ title, description, icon, date }) => (
  <div className="glass-panel p-8 flex flex-col md:flex-row items-start md:items-center justify-between group hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl border-(--color-glass-border) bg-(--color-glass-bg) backdrop-blur-xl border-l-8 border-l-(--color-brand-primary)">
    <div className="flex items-center space-x-6 mb-6 md:mb-0">
      <div className="w-16 h-16 rounded-2xl bg-(--color-brand-primary)/10 text-(--color-brand-primary) flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-black/5 border border-(--color-brand-primary)/20">
        {icon}
      </div>
      <div>
        <h3 className="font-black text-(--color-text-bright) text-xl uppercase italic tracking-tightest mb-1">{title}</h3>
        <p className="text-(--color-text-dim)/70 text-sm mb-3 font-medium italic">{description}</p>
        <span className="text-[10px] font-black text-(--color-text-dim) bg-(--color-bg-deep) px-3 py-1 rounded-lg border border-(--color-glass-border) uppercase tracking-widest italic">{date}</span>
      </div>
    </div>
    <div className="flex w-full md:w-auto space-x-3">
      <button className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 bg-(--color-bg-surface) hover:bg-(--color-brand-primary)/10 text-(--color-text-bright) rounded-xl text-xs font-black transition-all border border-(--color-glass-border) uppercase tracking-widest italic group/btn">
        <Share2 size={16} className="mr-3 text-(--color-text-dim) group-hover/btn:text-(--color-brand-primary)" /> Share
      </button>
      <button className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 bg-linear-to-r from-(--color-brand-primary) to-(--color-brand-accent) hover:shadow-xl hover:shadow-(--color-brand-primary)/30 text-white rounded-xl text-xs font-black transition-all uppercase tracking-widest italic">
        <Download size={16} className="mr-3" /> PDF Export
      </button>
    </div>
  </div>
);

const ReportsPage = () => {
  return (
    <div className="animate-in fade-in duration-500 max-w-6xl mx-auto space-y-12">
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-(--color-text-bright) tracking-tightest mb-3 uppercase italic">
          Intelligence <span className="bg-clip-text text-transparent bg-linear-to-r from-(--color-brand-primary) via-(--color-brand-secondary) to-(--color-brand-accent) glow-text">Reports</span>
        </h1>
        <p className="text-(--color-text-dim)/80 text-lg font-medium max-w-2xl italic leading-tight">Extract actionable insights from your late-night metabolic deflection history.</p>
      </div>
      
      <div className="space-y-6">
        <ReportCard 
          title="Weekly Risk Summary" 
          description="Detailed breakdown of your circadian eating patterns."
          date="Node GEN-724: Oct 24, 2026"
          icon={<Calendar size={28} />}
        />
        <ReportCard 
          title="Metabolic Trend Matrix" 
          description="Long-term trend analysis of your late-night consumption."
          date="Node GEN-701: Oct 01, 2026"
          icon={<BarChart2 size={28} />}
        />
        <ReportCard 
          title="Habit Deflection Score" 
          description="Tracking your acceptance rate of healthier alternatives."
          date="Node GEN-720: Oct 20, 2026"
          icon={<ShieldCheck size={28} />}
        />
        <ReportCard 
          title="Historical Risk Log" 
          description="Complete historical export of all scanned items."
          date="Node GEN-724: Oct 24, 2026"
          icon={<FileText size={28} />}
        />
      </div>
    </div>
  );
};

export default ReportsPage;
