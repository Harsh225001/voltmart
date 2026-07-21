import React, { useEffect, useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { PRODUCTS } from "../data/products.js";
import { 
  ArrowRight, 
  Clock, 
  Flame, 
  Zap, 
  ChevronRight 
} from "lucide-react";
import { motion } from "motion/react";

export const Hero = () => {
  const { setView } = useMart();
  const [liveTime, setLiveTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveTime(now.toLocaleTimeString("en-IN", { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Curate special items for showcase
  const iphone = PRODUCTS.find(p => p.id === "prod-iphone-15-pro");
  const watch = PRODUCTS.find(p => p.id === "prod-volt-watch-x");
  const coffee = PRODUCTS.find(p => p.id === "prod-blue-tokai-coffee");
  const sneaker = PRODUCTS.find(p => p.id === "prod-nike-airmax");

  return (
    <div className="relative py-8 md:py-12 overflow-hidden nothing-grid-bg dark:nothing-grid-bg bg-neutral-50/50 dark:bg-[#070709] transition-colors duration-300">
      
      {/* Background radial glowing gradients (CRED-style) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-volt/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-[#00e1ff]/5 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top-line announcement ticker */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#121216] border border-black/[0.04] dark:border-white/[0.04] text-[10px] sm:text-xs font-mono text-neutral-600 dark:text-neutral-400 mb-8 justify-start"
        >
          <span className="flex h-2 w-2 rounded-full bg-volt animate-pulse shadow-[0_0_8px_#00ff66]"></span>
          <span className="text-neutral-900 dark:text-white font-bold">VOLTMART COGNITIVE STORES</span>
          <span className="text-neutral-300 dark:text-neutral-700">|</span>
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-volt" /> 15% Instant Cashback with code <strong className="text-volt font-black">VOLTELITE</strong>
          </span>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Bento Cell 1: Cinematic Main Showcase (iPhone 15 Pro) - Takes 7 Cols */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            id="hero-bento-iphone"
            className="lg:col-span-7 rounded-3xl overflow-hidden relative min-h-[480px] lg:min-h-[520px] bg-gradient-to-br from-neutral-900 via-neutral-950 to-black text-white p-8 md:p-12 flex flex-col justify-between group shadow-2xl border border-white/[0.04] text-left"
          >
            {/* Background image overlay */}
            <div className="absolute right-0 bottom-0 w-full h-full md:w-[60%] opacity-20 md:opacity-40 pointer-events-none transition-transform duration-700 group-hover:scale-105">
              <img 
                src={iphone?.image} 
                alt="iPhone 15 Pro Max" 
                className="w-full h-full object-cover object-bottom"
              />
            </div>

            {/* Gradient wash */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>

            {/* Cell Content Header */}
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest uppercase bg-white/10 px-2.5 py-1 rounded-md text-volt">
                  FLAGSHIP EXCLUSIVE
                </span>
                <span className="flex items-center gap-1 text-[10px] font-mono text-neutral-400">
                  <Flame className="w-3 h-3 text-red-500" /> Best Seller
                </span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-extrabold font-display leading-[1.1] tracking-tight max-w-md text-white">
                iPhone 15 Pro Max <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-volt to-emerald-400">
                  Volt Edition
                </span>
              </h1>
              
              <p className="text-xs md:text-sm text-neutral-400 max-w-sm font-sans leading-relaxed">
                {iphone?.tagline} Powered by the modular A17 Pro core. Aerodynamic titanium, engineered for the absolute elite.
              </p>
            </div>

            {/* Cell Content Footer */}
            <div className="relative z-10 pt-8 flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">MEMBER ACQUISITION</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl md:text-3xl font-bold font-mono text-volt">₹1,44,900</span>
                  <span className="text-xs text-neutral-500 line-through">₹1,59,900</span>
                </div>
              </div>

              <motion.button 
                id="hero-buy-iphone-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setView("product", iphone?.id)}
                className="px-6 py-3.5 rounded-xl bg-volt text-black font-display font-bold text-sm flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(0,255,102,0.3)] hover:bg-volt/95 transition-all self-start sm:self-auto cursor-pointer"
              >
                <span>Acquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Divided into two cells vertically */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Bento Cell 2: Nothing-style Glass Clock + Watch (VoltWatch X) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              id="hero-bento-watch"
              className="rounded-3xl glass-card-dark p-6 flex flex-col justify-between relative overflow-hidden group border border-white/[0.05] h-[240px] text-left"
            >
              <div className="absolute right-0 top-0 w-1/2 h-full opacity-35 pointer-events-none group-hover:scale-105 transition-transform duration-500 animate-fade-in">
                <img 
                  src={watch?.image} 
                  alt="VoltWatch X" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Time + Product Name */}
              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase">MATRIX CHRONO</span>
                  <h3 className="text-lg font-bold font-display text-white">{watch?.name}</h3>
                  <p className="text-[11px] text-volt font-mono">Sapphire Edition</p>
                </div>
                
                {/* Nothing OS Dot Matrix Clock */}
                <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-right">
                  <div className="text-[10px] font-mono text-neutral-400">BOMBAY</div>
                  <div className="text-xs font-mono font-bold text-volt tracking-wider">{liveTime || "17:23:28"}</div>
                </div>
              </div>

              {/* Action */}
              <div className="relative z-10 flex justify-between items-baseline">
                <span className="text-lg font-bold font-mono text-white">₹12,499</span>
                <button 
                  id="hero-watch-btn"
                  onClick={() => setView("product", watch?.id)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-volt hover:text-black text-white transition-all flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Bento Cell 3: Blinkit-style organic delivery (Blue Tokai Coffee & sneakers) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              id="hero-bento-delivery"
              className="rounded-3xl bg-neutral-900 text-white p-6 flex flex-col justify-between relative overflow-hidden h-[256px] border border-white/[0.03] text-left"
            >
              {/* Decorative light path */}
              <div className="absolute -left-20 -bottom-20 w-44 h-44 rounded-full bg-volt/10 blur-[50px]"></div>

              <div className="flex justify-between items-start relative z-10">
                <div className="space-y-1">
                  <div className="flex items-center gap-1 bg-volt/15 border border-volt/30 px-2 py-0.5 rounded-md text-[9px] font-mono text-volt w-max justify-start">
                    <Clock className="w-3 h-3" />
                    <span>DELIVERING IN 10 MINS</span>
                  </div>
                  <h3 className="text-base font-bold font-display mt-2 text-white">Daily Fuel & Streetwear</h3>
                  <p className="text-[11px] text-neutral-400 max-w-[200px]">Organically roasted Chikmagalur beans to Air Max sneakers. Speed redefined.</p>
                </div>

                {/* Micro Images Showcase */}
                <div className="flex -space-x-4">
                  <div className="w-12 h-12 rounded-full border-2 border-neutral-900 overflow-hidden shadow-lg bg-neutral-800">
                    <img src={coffee?.image} alt="Blue Tokai" className="w-full h-full object-cover" />
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-neutral-900 overflow-hidden shadow-lg bg-neutral-800">
                    <img src={sneaker?.image} alt="Air Max" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>

              {/* Action Buttons to categories */}
              <div className="flex gap-2 relative z-10">
                <button 
                  id="hero-coffee-btn"
                  onClick={() => setView("product", coffee?.id)}
                  className="flex-1 py-2 px-3 text-[10px] font-mono font-bold rounded-xl border border-white/10 hover:border-volt/50 hover:bg-volt/5 text-neutral-300 hover:text-volt text-center transition-all cursor-pointer"
                >
                  Get Fresh Brew
                </button>
                <button 
                  id="hero-sneaker-btn"
                  onClick={() => setView("product", sneaker?.id)}
                  className="flex-1 py-2 px-3 text-[10px] font-mono font-bold rounded-xl bg-volt text-black hover:bg-volt/90 text-center transition-all cursor-pointer"
                >
                  Acquire Nike Air
                </button>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </div>
  );
};
