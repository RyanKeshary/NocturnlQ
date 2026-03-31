import React, { useState } from 'react';
import { ShieldAlert, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { newsArticles } from '../data/newsArticles';

const FoodSafetyNews = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const visibleArticles = isExpanded ? newsArticles : newsArticles.slice(0, 6);

  return (
    <div className="glass-panel p-10 mt-12 bg-(--color-glass-bg) border-(--color-glass-border) backdrop-blur-xl hover:shadow-[0_40px_100px_rgba(0,0,0,0.3)] transition-all duration-700 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-full bg-linear-to-l from-(--color-brand-accent)/5 to-transparent"></div>
      
      <div className="flex items-center justify-between mb-10 border-b border-(--color-glass-border) pb-6">
        <div>
          <h2 className="text-3xl font-black text-(--color-text-bright) flex items-center uppercase italic tracking-tightest">
            <ShieldAlert className="mr-4 text-(--color-brand-accent)" size={32} />
            Global <span className="bg-clip-text text-transparent bg-linear-to-r from-(--color-brand-primary) to-(--color-brand-accent) ml-3">Intercepts</span>
          </h2>
          <p className="text-(--color-text-dim)/40 text-[10px] font-black uppercase tracking-[0.3em] mt-2 italic">Intelligence feed from international health clusters</p>
        </div>
        <div className="hidden md:flex items-center">
          <span className="w-2.5 h-2.5 rounded-full bg-(--color-brand-accent) mr-3 animate-ping shadow-[0_0_15px_var(--color-brand-accent)]"></span>
          <span className="text-[10px] font-black text-(--color-text-bright) uppercase tracking-[0.2em] italic">Live Broadcast</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {visibleArticles.map((article, index) => (
            <motion.div 
              key={article.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col bg-(--color-bg-deep)/50 backdrop-blur-sm border border-(--color-glass-border) rounded-4xl p-7 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group/news hover:bg-(--color-bg-surface)"
            >
              <div className="flex justify-between items-center mb-5">
                <span className="text-[9px] font-black text-(--color-brand-primary) uppercase bg-(--color-brand-primary)/10 border border-(--color-brand-primary)/20 px-3 py-1 rounded-lg tracking-widest italic">
                  {article.source.name}
                </span>
                <span className="text-[9px] text-(--color-text-dim)/40 font-black uppercase tracking-widest italic">
                  {new Date(article.publishedAt).toLocaleDateString()}
                </span>
              </div>
              <h3 className="font-black text-(--color-text-bright) text-lg line-clamp-2 mb-4 group-hover/news:text-(--color-brand-primary) transition-colors italic tracking-tight leading-tight">
                {article.title}
              </h3>
              <p className="text-xs text-(--color-text-dim)/70 line-clamp-3 mb-8 font-medium leading-relaxed italic">
                {article.description || "Segment-Z data indicates high correlation with metabolic disruption protocols observed in global test nodes."}
              </p>
              <a 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-auto flex items-center justify-center space-x-3 py-4 bg-linear-to-r from-(--color-brand-primary) to-(--color-brand-accent) rounded-2xl text-white text-[10px] font-black uppercase tracking-[0.2em] italic hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-(--color-brand-primary)/20"
              >
                <span>Access Node</span>
                <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-12 flex justify-center">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="group flex items-center space-x-4 px-10 py-5 bg-(--color-bg-deep) hover:bg-(--color-bg-surface) border border-(--color-brand-primary)/20 rounded-2xl transition-all duration-500 shadow-2xl hover:shadow-(--color-brand-primary)/10 group/btn"
        >
          <span className="text-sm font-black text-(--color-text-bright) uppercase tracking-[0.3em] italic group-hover/btn:text-(--color-brand-primary) transition-colors">
            {isExpanded ? 'Minimize Intelligence Archive' : 'Open Intelligence Archive'}
          </span>
          <div className={`p-2 rounded-full border border-(--color-brand-primary)/30 group-hover/btn:border-(--color-brand-primary) transition-all ${isExpanded ? 'rotate-180' : ''}`}>
            <ChevronDown className="text-(--color-brand-primary)" size={20} />
          </div>
        </button>
      </div>
    </div>
  );
};

export default FoodSafetyNews;