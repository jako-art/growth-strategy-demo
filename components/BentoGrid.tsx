import React from 'react';
import { motion } from 'framer-motion';
import { ANALYSIS_DATA } from '../constants';
import { AnalysisItem } from '../types';
import { AlertTriangle, CheckCircle, Lightbulb, Zap } from 'lucide-react';

const icons = {
  problem: AlertTriangle,
  strength: CheckCircle,
  insight: Lightbulb,
  rule: Zap
};

const colors = {
  problem: 'text-brand-rose border-brand-rose/30 bg-brand-rose/5',
  strength: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5',
  insight: 'text-brand-blue border-brand-blue/30 bg-brand-blue/5',
  rule: 'text-brand-yellow border-brand-yellow/30 bg-brand-yellow/5'
};

const BentoCard: React.FC<{ item: AnalysisItem; index: number }> = ({ item, index }) => {
  const Icon = icons[item.type];
  const styleClass = colors[item.type];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`relative p-8 rounded-2xl border backdrop-blur-md group hover:border-opacity-100 transition-all duration-300 h-full flex flex-col ${styleClass.split(' ')[1]} ${styleClass.split(' ')[2].replace('bg-', 'hover:bg-opacity-10 ')}`}
    >
      <div className={`absolute top-4 right-4 p-2 rounded-full border ${styleClass.split(' ')[1]}`}>
        <Icon size={24} className={styleClass.split(' ')[0]} />
      </div>

      <h3 className={`text-2xl font-bold mb-4 uppercase tracking-tight ${styleClass.split(' ')[0]}`}>
        {item.title}
      </h3>

      <p className="text-gray-400 mb-6 font-light leading-relaxed">
        {item.description}
      </p>

      <ul className="space-y-3 mt-auto">
        {item.points?.map((point, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${styleClass.split(' ')[0].replace('text-', 'bg-')}`} />
            {point}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const BentoGrid: React.FC = () => {
  return (
    <section id="analysis" className="py-24 px-6 md:px-12 bg-brand-dark relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase">
            Текущая <span className="text-brand-lime">ситуация</span>
          </h2>
          <div className="w-24 h-1 bg-brand-lime" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-fr">
          {ANALYSIS_DATA.map((item, index) => (
            <BentoCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;