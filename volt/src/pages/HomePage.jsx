import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { Hero } from "../components/Hero.jsx";
import { FlashSale } from "../components/FlashSale.jsx";
import { ProductCard } from "../components/ProductCard.jsx";
import { 
  Sparkles, 
  Layers, 
  CheckCircle, 
  Mail, 
  Zap, 
  MapPin, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const HomePage = () => {
  const { products, currentView, setView, addNotification } = useMart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  if (currentView !== "home") return null;

  // Filter Categories
  const categories = ["All", "Mobiles & Tablets", "Electronics", "Smart Home", "Daily Essentials", "Men's Lifestyle"];

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    addNotification("Access Authorized", "Your email has been added to our secret drops registry.");
    setNewsletterEmail("");
  };

  return (
    <div className="bg-neutral-50 dark:bg-[#070709] transition-colors duration-300">
      
      {/* 1. Cinematic Bento Hero */}
      <Hero />

      {/* 2. Urgent Flash Sale releasing */}
      <FlashSale />

      {/* 3. Core Storefront Catalog Section */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 text-left">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-volt uppercase tracking-widest">
              <Layers className="w-4 h-4 text-volt" />
              <span>CURATED COLLECTIONS REGISTRY</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-neutral-900 dark:text-white">
              Acquire Luxury Hardware
            </h2>
            <p className="text-xs text-neutral-400">Hand-selected devices, essentials, and accessories configured for premium standards.</p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 font-mono text-[10px] tracking-wider uppercase font-bold">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-3.5 rounded-xl border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-volt border-volt text-black font-black"
                    : "bg-white dark:bg-[#0c0c0f] text-neutral-500 border-black/[0.05] dark:border-white/[0.05] hover:text-neutral-800 dark:hover:text-white hover:border-volt/35"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* 4. Brand partners display (Nothing style minimalism) */}
      <div className="py-12 bg-white dark:bg-[#0a0a0c] border-y border-black/[0.04] dark:border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-1.5 mb-8">
            <span className="text-[9px] font-mono text-volt uppercase tracking-widest font-black">AUTHORIZED INTEGRATIONS</span>
            <h3 className="text-xs font-bold font-display text-neutral-400 uppercase tracking-widest">PARTNER PLATFORM REGISTRIES</h3>
          </div>

          <div className="grid grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-items-center opacity-40 dark:opacity-20 hover:opacity-100 transition-opacity duration-300">
            {["APPLE", "NOTHING", "CRED", "NIKE", "BOSE", "SEIKO", "TATA CLIQ", "BLINKIT"].map((b, idx) => (
              <span key={idx} className="font-display font-extrabold text-xs tracking-widest text-neutral-900 dark:text-white">
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Testimonial carousel section (Apple style clean quotes) */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] p-8 rounded-3xl space-y-4">
            <div className="flex text-volt">
              {[...Array(5)].map((_, i) => <span key={i} className="text-sm">★</span>)}
            </div>
            <p className="text-sm text-neutral-500 italic leading-relaxed">
              "The design of VoltMart is unlike any e-commerce site I've ever experienced in India. The bento layout and Nothing-style clock are visual masterworks. Truly premium."
            </p>
            <div>
              <h4 className="text-xs font-bold font-display text-neutral-900 dark:text-white">Kunal Shah</h4>
              <p className="text-[10px] text-neutral-400 font-mono">CRED Founder • Member #002</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] p-8 rounded-3xl space-y-4">
            <div className="flex text-volt">
              {[...Array(5)].map((_, i) => <span key={i} className="text-sm">★</span>)}
            </div>
            <p className="text-sm text-neutral-500 italic leading-relaxed">
              "Ordered organic Blue Tokai whole beans and a Nothing Phone 2 on Sunday night. The priority morning express courier delivered them at 8:00 AM. Fast, curated, and pristine."
            </p>
            <div>
              <h4 className="text-xs font-bold font-display text-neutral-900 dark:text-white">Ananya Deshmukh</h4>
              <p className="text-[10px] text-neutral-400 font-mono">Creative Director • Mumbai</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] p-8 rounded-3xl space-y-4">
            <div className="flex text-volt">
              {[...Array(5)].map((_, i) => <span key={i} className="text-sm">★</span>)}
            </div>
            <p className="text-sm text-neutral-500 italic leading-relaxed">
              "I used the AI Chatbot to find the best titanium smartphone and ask about coupons. The response matched real stock options perfectly and let me add it to the cart directly!"
            </p>
            <div>
              <h4 className="text-xs font-bold font-display text-neutral-900 dark:text-white">Vikram Malhotra</h4>
              <p className="text-[10px] text-neutral-400 font-mono">Software Architect • Bengaluru</p>
            </div>
          </div>

        </div>
      </div>

      {/* 6. Dot Grid Matrix Newsletter sign-up panel */}
      <div className="py-12 bg-white dark:bg-[#0a0a0c] border-t border-black/[0.04] dark:border-white/[0.04]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="space-y-1.5">
            <div className="flex justify-center items-center gap-1.5 text-xs font-mono text-volt uppercase tracking-widest font-black">
              <Mail className="w-4 h-4 text-volt animate-bounce" />
              <span>SECRET ACCESS DROPS</span>
            </div>
            <h3 className="text-xl md:text-2xl font-black font-display text-neutral-900 dark:text-white uppercase tracking-tight">
              Join the Private Ledger
            </h3>
            <p className="text-xs text-neutral-400 max-w-md mx-auto">Receive priority notifications for secret drops, titanium restocks, and unique coupon keys.</p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email to authenticate"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-neutral-100 dark:bg-white/[0.03] text-neutral-800 dark:text-white border border-transparent focus:border-volt/30 text-xs outline-none"
            />
            <button
              type="submit"
              className="py-3 px-6 rounded-xl bg-volt text-black font-display font-bold text-xs uppercase tracking-wider shadow-md hover:bg-volt/90 cursor-pointer"
            >
              Request Credentials
            </button>
          </form>
        </div>
      </div>

      {/* 7. Premium Footer */}
      <footer className="bg-neutral-900 text-white dark:bg-[#050507] border-t border-white/[0.04] py-16 text-left text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-10">
          
          <div className="space-y-4 col-span-2 md:col-span-1">
            <span className="text-sm font-black font-display text-transparent bg-clip-text bg-gradient-to-r from-volt to-emerald-400 tracking-widest">
              VOLTMART
            </span>
            <p className="text-[11px] text-neutral-500 max-w-xs leading-relaxed">
              World-class Indian luxury technology and lifestyle market configured for premium standards. Engineered with extreme design detail.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold">MARKET RIG</h4>
            <ul className="space-y-2 text-[11px] text-neutral-500">
              <li><button onClick={() => setView("home")} className="hover:text-volt text-left">Browse Store</button></li>
              <li><button onClick={() => setView("compare")} className="hover:text-volt text-left">Specs Comparator</button></li>
              <li><button onClick={() => setView("admin")} className="hover:text-volt text-left">Operator Control</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold">MEMBERSHIP</h4>
            <ul className="space-y-2 text-[11px] text-neutral-500">
              <li><button onClick={() => setView("account")} className="hover:text-volt text-left">Track Dispatches</button></li>
              <li><button onClick={() => setView("account")} className="hover:text-volt text-left">Secret Wishlists</button></li>
              <li><button onClick={() => setView("home")} className="hover:text-volt text-left">Flat 15% Rebate</button></li>
            </ul>
          </div>

          <div className="space-y-3 col-span-2 md:col-span-1">
            <h4 className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold">LEDGER STATUS</h4>
            <p className="text-[11px] text-volt font-mono flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-volt animate-ping"></span>
              <span>VOLTMART CORE STATUS: ACTIVE</span>
            </p>
            <div className="text-[10px] text-neutral-500 font-mono mt-3">
              <span className="block">REGISTRY: BOMBAY, IN</span>
              <span className="block">ZONE: ASIA-SOUTH-1</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row justify-between items-center text-[10px] text-neutral-500 gap-4 font-mono">
          <span>© 2026 VOLTMART INCORPORATIONS. ALL SELECTION RIGHTS WARRENTED.</span>
          <div className="flex gap-4">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-volt" /> CRED TRANS SECURE</span>
            <span>T&C VALIDATED</span>
          </div>
        </div>
      </footer>

    </div>
  );
};
