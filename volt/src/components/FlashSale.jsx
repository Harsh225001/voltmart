import React, { useState, useEffect } from "react";
import { useMart } from "../context/MartContext.jsx";
import { ProductCard } from "./ProductCard.jsx";
import { Zap, Clock } from "lucide-react";
import { motion } from "motion/react";

export const FlashSale = () => {
  const { products } = useMart();
  const [timeLeft, setTimeLeft] = useState({ hrs: 2, mins: 44, secs: 19 });

  // Countdown timer logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) {
          return { ...prev, secs: prev.secs - 1 };
        } else if (prev.mins > 0) {
          return { ...prev, mins: prev.mins - 1, secs: 59 };
        } else if (prev.hrs > 0) {
          return { hrs: prev.hrs - 1, mins: 59, secs: 59 };
        } else {
          clearInterval(timer);
          return { hrs: 0, mins: 0, secs: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Filter trending flash products
  const flashProducts = products.filter(p => p.trending).slice(0, 4);

  return (
    <div className="py-12 bg-white dark:bg-[#0a0a0c] border-y border-black/[0.04] dark:border-white/[0.03] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Flash sale header with dynamic ticker */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-black/[0.03] dark:border-white/[0.03] gap-4">
          <div className="space-y-1 text-left">
            <div className="flex items-center gap-2 text-volt font-mono text-xs uppercase tracking-widest font-black justify-start">
              <Zap className="w-4 h-4 fill-volt" />
              <span>STRICT TIMED SELECTION</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-neutral-900 dark:text-white">
              Volt Flash Release
            </h2>
            <p className="text-xs text-neutral-400">Hand-curated digital artifacts at exclusive member conversion valuations.</p>
          </div>

          {/* Glowing countdown timer */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-neutral-400 text-xs font-mono">
              <Clock className="w-3.5 h-3.5 text-neutral-400" />
              <span>EXPIRES IN</span>
            </div>

            <div className="flex gap-1.5 font-mono text-sm font-black">
              <div className="flex items-center justify-center bg-neutral-950 dark:bg-volt text-white dark:text-black w-10 h-10 rounded-xl shadow-md">
                {String(timeLeft.hrs).padStart(2, "0")}h
              </div>
              <span className="text-neutral-300 dark:text-neutral-700 self-center font-bold">:</span>
              <div className="flex items-center justify-center bg-neutral-950 dark:bg-volt text-white dark:text-black w-10 h-10 rounded-xl shadow-md">
                {String(timeLeft.mins).padStart(2, "0")}m
              </div>
              <span className="text-neutral-300 dark:text-neutral-700 self-center font-bold">:</span>
              <div className="flex items-center justify-center bg-red-500 text-white w-10 h-10 rounded-xl shadow-md animate-pulse">
                {String(timeLeft.secs).padStart(2, "0")}s
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal scroll of products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashProducts.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};
