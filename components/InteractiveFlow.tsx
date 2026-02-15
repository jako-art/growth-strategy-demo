import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STRATEGY_DATA } from '../constants';
import { StrategyItem } from '../types';
import { ArrowRight, ChevronRight, TrendingUp, Layers, Wrench } from 'lucide-react';

const FlowCard: React.FC<{
  item: StrategyItem;
  isActive: boolean;
  onClick: () => void;
}> = ({ item, isActive, onClick }) => {
  return (
    <motion.div
      layout
      onClick={onClick}
      className={`cursor-pointer group relative overflow-hidden rounded-xl border transition-all duration-300 ${isActive
        ? 'border-brand-lime bg-brand-lime/5'
        : 'border-white/10 bg-white/5 hover:border-white/30'
        }`}
    >
      <div className="p-6 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className={`p-2 rounded-lg ${isActive ? 'bg-brand-lime text-brand-black' : 'bg-white/10 text-white'}`}>
            {item.category === 'fix' ? <Wrench size={20} /> : <Layers size={20} />}
          </div>
          <div className={`text-xs font-mono px-2 py-1 rounded border ${item.impactLevel === 'high' ? 'border-red-500 text-red-500' :
            item.impactLevel === 'medium' ? 'border-yellow-500 text-yellow-500' :
              'border-blue-500 text-blue-500'
            }`}>
            {item.impactLevel.toUpperCase()} IMPACT
          </div>
        </div>

        <h3 className={`text-xl font-bold mb-2 ${isActive ? 'text-brand-lime' : 'text-white'}`}>
          {item.action}
        </h3>

        <p className="text-sm text-gray-400 line-clamp-2">
          {item.mechanism}
        </p>

        <div className="mt-6 flex items-center justify-between text-xs font-mono uppercase text-gray-500">
          <span>{item.category === 'fix' ? 'Фикс проблем' : 'Гипотеза'}</span>
          <ChevronRight className={`transition-transform duration-300 ${isActive ? 'rotate-90 text-brand-lime' : ''}`} />
        </div>
      </div>
    </motion.div>
  );
};

const DetailView: React.FC<{ item: StrategyItem }> = ({ item }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full border border-brand-lime/30 bg-gradient-to-br from-brand-lime/5 to-transparent rounded-2xl p-8 md:p-12 flex flex-col justify-center relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-32 bg-brand-lime/10 blur-[100px] rounded-full pointer-events-none" />

      <h4 className="text-sm font-mono text-brand-lime mb-2 tracking-widest uppercase">
        Ожидаемый эффект
      </h4>
      <h2 className="text-3xl md:text-5xl font-black text-white mb-8">
        {item.expectation}
      </h2>

      <div className="grid gap-6">
        <div className="bg-brand-black/50 border border-white/10 p-6 rounded-xl backdrop-blur-sm">
          <p className="text-gray-400 text-sm uppercase tracking-wider mb-2">Механика</p>
          <p className="text-white text-lg">{item.mechanism}</p>
        </div>

        <div className="flex items-center gap-4 bg-brand-lime text-brand-black p-6 rounded-xl shadow-[0_0_30px_rgba(190,242,100,0.2)]">
          <TrendingUp size={32} />
          <div>
            <p className="font-bold text-xs uppercase opacity-70">Ключевая метрика</p>
            <p className="text-2xl md:text-3xl font-black">{item.metric}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const InteractiveFlow: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(STRATEGY_DATA[0].id);

  const activeItem = STRATEGY_DATA.find(item => item.id === selectedId);

  return (
    <section id="strategy" className="py-24 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
      {/* Background noise/grid */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase">
              Дерево <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-lime to-brand-blue">решений</span>
            </h2>
            <p className="text-gray-400 max-w-lg">
              Интерактивная карта действий. Выберите карточку слева, чтобы увидеть прогноз влияния на метрики.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-brand-lime rounded-full"></div>
              <span className="text-sm text-gray-400">Активно</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-white/20 rounded-full"></div>
              <span className="text-sm text-gray-400">В очереди</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 h-auto lg:h-[600px]">
          {/* Left Column: List of Strategies */}
          <div className="lg:col-span-5 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar h-full">

            {/* Fixes Block */}
            <div className="mb-2">
              <h3 className="text-3xl font-black text-brand-lime uppercase tracking-tight mb-6 pl-1">
                Фикс проблем
              </h3>
              <div className="flex flex-col gap-3">
                {STRATEGY_DATA.filter(i => i.category === 'fix').map((item) => (
                  <FlowCard
                    key={item.id}
                    item={item}
                    isActive={selectedId === item.id}
                    onClick={() => setSelectedId(item.id)}
                  />
                ))}
              </div>
            </div>

            {/* Hypotheses Block */}
            <div className="mt-8 mb-2">
              <h3 className="text-3xl font-black text-brand-blue uppercase tracking-tight mb-6 pl-1">
                Усиление намерения / Гипотезы
              </h3>
              <div className="flex flex-col gap-3">
                {STRATEGY_DATA.filter(i => i.category === 'hypothesis').map((item) => (
                  <FlowCard
                    key={item.id}
                    item={item}
                    isActive={selectedId === item.id}
                    onClick={() => setSelectedId(item.id)}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Center Connector (Desktop only) */}
          <div className="hidden lg:flex lg:col-span-1 items-center justify-center relative">
            <div className="h-[80%] w-[1px] bg-gradient-to-b from-transparent via-brand-lime/50 to-transparent absolute"></div>
            <div className="p-2 bg-brand-black border border-brand-lime rounded-full z-10">
              <ArrowRight className="text-brand-lime" />
            </div>
          </div>

          {/* Right Column: Result Visualization */}
          <div className="lg:col-span-6 h-full">
            <AnimatePresence mode="wait">
              {activeItem && <DetailView key={activeItem.id} item={activeItem} />}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFlow;