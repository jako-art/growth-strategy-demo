import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const RevenueProjection: React.FC = () => {
    const [month, setMonth] = useState(0);
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            const timer = setInterval(() => {
                setMonth(prev => {
                    if (prev >= 12) {
                        clearInterval(timer);
                        return prev;
                    }
                    return prev + 1;
                });
            }, 100);
            return () => clearInterval(timer);
        }
    }, [isInView]);

    const baseRevenue = 50; // млн
    // Агрессивный рост, чтобы показать потенциал (около 8-9% в месяц, приводит к ~140млн через год)
    const growthRate = 0.09;

    const projectedRevenue = Math.round(baseRevenue * Math.pow(1 + growthRate, month));
    const totalGrowth = Math.round(((projectedRevenue - baseRevenue) / baseRevenue) * 100);

    return (
        <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
            <motion.div
                ref={containerRef}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h2 className="text-4xl md:text-6xl font-black mb-16 uppercase tracking-wide">
                    ВЫРУЧКА <span className="text-brand-lime ml-3">ПОСЛЕ ВНЕДРЕНИЯ</span>
                </h2>

                <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 md:p-12 overflow-hidden relative">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-lime/5 blur-[120px] rounded-full pointer-events-none" />

                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative z-10">
                        {/* Controls & Stat */}
                        <div className="w-full lg:w-1/3 space-y-10">
                            <div>
                                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-4">
                                    Срок работы
                                </p>
                                <div className="flex items-end gap-3 mb-6">
                                    <span className="text-6xl font-bold text-white leading-none">{month}</span>
                                    <span className="text-xl text-gray-400 font-medium pb-1">месяцев</span>
                                </div>

                                <div className="relative h-12 flex items-center">
                                    <input
                                        type="range"
                                        min="0"
                                        max="12"
                                        step="1"
                                        value={month}
                                        onChange={(e) => setMonth(parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-lime/50 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-lime [&::-webkit-slider-thumb]:shadow-[0_0_20px_rgba(211,243,107,0.5)] [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110"
                                    />
                                </div>
                                <p className="text-xs text-gray-600 mt-2">
                                    Перетащите ползунок, чтобы увидеть прогноз
                                </p>
                            </div>

                            <div>
                                <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-3">
                                    Monthly Run Rate
                                </p>
                                <div className="flex items-baseline gap-3">
                                    <motion.span
                                        key={projectedRevenue}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="text-7xl md:text-8xl font-black text-brand-lime tracking-tighter"
                                    >
                                        {projectedRevenue}
                                    </motion.span>
                                    <span className="text-2xl md:text-3xl text-white font-bold">МЛН ₽</span>
                                </div>
                            </div>

                            <div className="p-5 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400 text-sm">Прирост к базе (50 млн)</span>
                                    <span className="text-brand-lime font-mono text-lg font-bold">+{totalGrowth}%</span>
                                </div>
                            </div>
                        </div>

                        {/* Chart Visualization */}
                        <div className="w-full lg:w-2/3 h-[300px] md:h-[400px] flex items-end gap-2 md:gap-4 px-4 pb-4 border-b border-white/10 relative">
                            {/* Grid lines */}
                            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-4">
                                <div className="w-full h-px bg-white/5" />
                                <div className="w-full h-px bg-white/5" />
                                <div className="w-full h-px bg-white/5" />
                                <div className="w-full h-px bg-white/5" />
                            </div>

                            {Array.from({ length: 13 }).map((_, i) => {
                                const val = Math.round(baseRevenue * Math.pow(1 + growthRate, i));
                                const maxVal = Math.round(baseRevenue * Math.pow(1 + growthRate, 12));
                                const heightPercent = (val / maxVal) * 100;
                                const isCurrent = i === month;
                                const isPast = i < month;

                                return (
                                    <div key={i} className="flex-1 flex flex-col justify-end gap-3 group relative h-full z-10">
                                        <div className={`absolute -top-12 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-800 rounded text-xs font-mono text-white whitespace-nowrap transition-all duration-300 ${isCurrent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}>
                                            {val} млн
                                            <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45" />
                                        </div>

                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{
                                                height: `${heightPercent}%`,
                                                backgroundColor: isCurrent ? '#D3F36B' : isPast ? 'rgba(211, 243, 107, 0.4)' : '#1F1F1F',
                                            }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                            className={`w-full rounded-t-lg transition-colors duration-300 relative overflow-hidden`}
                                        >
                                            {isCurrent && (
                                                <motion.div
                                                    className="absolute inset-0 bg-white/20"
                                                    initial={{ top: '100%' }}
                                                    animate={{ top: '-100%' }}
                                                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                                />
                                            )}
                                        </motion.div>

                                        <span className={`text-xs text-center font-mono uppercase transition-colors duration-300 ${isCurrent ? 'text-brand-lime font-bold' : 'text-gray-600'}`}>
                                            {i === 0 ? 'Start' : `${i} мес`}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default RevenueProjection;
