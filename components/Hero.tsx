import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-6 md:px-12 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:50px_50px] opacity-20 pointer-events-none" />

      {/* Radial Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-lime/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="px-3 py-1 bg-brand-lime/10 border border-brand-lime/20 text-brand-lime text-xs font-bold tracking-widest uppercase rounded-full">
            Тестовое задание
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-8"
        >
          АНАЛИЗ <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-lime to-white">
            СТРУКТУРА
          </span> <br />
          УЛУЧШЕНИЯ
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-xl text-gray-400 text-lg md:text-xl leading-relaxed mb-12 border-l-2 border-brand-lime/50 pl-6"
        >
          Стратегия кратного роста метрик через починку багов, усиление намерений и серию быстрых гипотез.
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap gap-4"
        >
          <button onClick={() => document.getElementById('analysis')?.scrollIntoView({ behavior: 'smooth' })} className="group relative px-8 py-4 bg-brand-lime text-brand-black font-bold uppercase tracking-wider overflow-hidden hover:bg-brand-accent transition-colors">
            <span className="relative z-10 flex items-center gap-2">
              Смотреть разбор <ArrowDownRight size={20} />
            </span>
          </button>

          <button onClick={() => document.getElementById('strategy')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 border border-white/10 text-white font-bold uppercase tracking-wider hover:bg-white/5 transition-colors flex items-center gap-2">
            <Zap size={20} className="text-brand-lime" />
            Гипотезы роста
          </button>
        </motion.div>
      </div>

      {/* Decorative ticker */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden py-4 border-t border-white/10 bg-brand-black/80 backdrop-blur-sm">
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] opacity-50 font-mono text-sm text-brand-lime">
          GROWTH HACKING /// RETENTION RATE /// CONVERSION OPTIMIZATION /// USER FLOW /// A/B TESTING /// DATA DRIVEN ///
          GROWTH HACKING /// RETENTION RATE /// CONVERSION OPTIMIZATION /// USER FLOW /// A/B TESTING /// DATA DRIVEN ///
        </div>
      </div>
    </section>
  );
};

export default Hero;