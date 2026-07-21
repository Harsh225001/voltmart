import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { ArrowLeft, ArrowLeftRight, Check, X, Shield, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const ComparePage = () => {
  const { currentView, setView, products, addToCart } = useMart();

  const [prodAId, setProdAId] = useState(products[0]?.id || "");
  const [prodBId, setProdBId] = useState(products[1]?.id || "");

  if (currentView !== "compare") return null;

  const prodA = products.find(p => p.id === prodAId);
  const prodB = products.find(p => p.id === prodBId);

  // Compile unique spec keys
  const specKeys = [
    { label: "Acquisition Price", getValue: (p) => `₹${p.price.toLocaleString("en-IN")}` },
    { label: "Original Retail Value", getValue: (p) => `₹${p.originalPrice.toLocaleString("en-IN")}` },
    { label: "Rating Metric", getValue: (p) => `${p.rating} / 5.0` },
    { label: "Curated Brand", getValue: (p) => p.brand.toUpperCase() },
    { label: "Stock Depot", getValue: (p) => `${p.stock} units left` },
    { label: "Delivery Speed", getValue: (p) => `${p.estimatedDeliveryDays} day priority` },
    { label: "Category Registry", getValue: (p) => p.category }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#070709] py-12 px-4 sm:px-6 lg:px-8 text-neutral-800 dark:text-neutral-200 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation Head */}
        <div className="text-left">
          <button
            onClick={() => setView("home")}
            className="text-neutral-400 hover:text-white flex items-center gap-1 text-[11px] font-mono mb-2 uppercase cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to storefront</span>
          </button>
          
          <div className="flex items-center gap-3 mt-4">
            <div className="w-10 h-10 rounded-xl bg-volt/10 flex items-center justify-center text-volt">
              <ArrowLeftRight className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black font-display text-neutral-900 dark:text-white uppercase tracking-tight">
                Volt Side-by-Side Comparator
              </h1>
              <p className="text-xs text-neutral-400">Technical specifications ledger audit for elite hardware arrays.</p>
            </div>
          </div>
        </div>

        {/* Selection Selectors row */}
        <div className="grid grid-cols-2 gap-6 p-4 rounded-3xl bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] text-xs">
          <div className="space-y-1.5 text-left">
            <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">CHOOSE HARDWARE RECORD A</label>
            <select
              value={prodAId}
              onChange={(e) => setProdAId(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-neutral-50 dark:bg-[#121216] border border-black/[0.05] dark:border-white/[0.06] text-neutral-800 dark:text-white font-sans font-bold outline-none cursor-pointer"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.brand} - {p.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5 text-left">
            <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-wider">CHOOSE HARDWARE RECORD B</label>
            <select
              value={prodBId}
              onChange={(e) => setProdBId(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-neutral-50 dark:bg-[#121216] border border-black/[0.05] dark:border-white/[0.06] text-neutral-800 dark:text-white font-sans font-bold outline-none cursor-pointer"
            >
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.brand} - {p.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparison grid table */}
        {prodA && prodB && (
          <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl overflow-hidden shadow-2xl text-xs md:text-sm">
            
            {/* Table Header: Images and Titles */}
            <div className="grid grid-cols-3 border-b border-black/[0.06] dark:border-white/[0.06] p-6 bg-neutral-50/50 dark:bg-[#070709]/50 items-center gap-4 text-left">
              <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">TECHNICAL AUDIT</div>
              
              {/* Product A Title */}
              <div className="space-y-3">
                <img src={prodA.image} alt="" className="w-16 h-16 object-cover rounded-xl bg-neutral-100 dark:bg-neutral-900 mx-auto" />
                <div className="text-center">
                  <h4 className="font-bold text-neutral-900 dark:text-white text-xs">{prodA.name}</h4>
                  <p className="text-[10px] text-neutral-400">{prodA.brand}</p>
                </div>
              </div>

              {/* Product B Title */}
              <div className="space-y-3">
                <img src={prodB.image} alt="" className="w-16 h-16 object-cover rounded-xl bg-neutral-100 dark:bg-neutral-900 mx-auto" />
                <div className="text-center">
                  <h4 className="font-bold text-neutral-900 dark:text-white text-xs">{prodB.name}</h4>
                  <p className="text-[10px] text-neutral-400">{prodB.brand}</p>
                </div>
              </div>
            </div>

            {/* Spec Table Rows */}
            <div className="divide-y divide-black/[0.04] dark:divide-white/[0.03]">
              {specKeys.map((spec, sIdx) => (
                <div key={sIdx} className="grid grid-cols-3 p-4 items-center gap-4 text-left font-sans">
                  <div className="font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                    {spec.label}
                  </div>
                  <div className="font-bold text-neutral-800 dark:text-neutral-200">
                    {spec.getValue(prodA)}
                  </div>
                  <div className="font-bold text-neutral-800 dark:text-neutral-200">
                    {spec.getValue(prodB)}
                  </div>
                </div>
              ))}

              {/* Tagline Compare */}
              <div className="grid grid-cols-3 p-4 items-start gap-4 text-left font-sans">
                <div className="font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                  Member Vibe
                </div>
                <div className="text-xs text-neutral-500 italic">
                  "{prodA.tagline}"
                </div>
                <div className="text-xs text-neutral-500 italic">
                  "{prodB.tagline}"
                </div>
              </div>

              {/* Feature/Description summaries */}
              <div className="grid grid-cols-3 p-4 items-start gap-4 text-left font-sans">
                <div className="font-mono text-[10px] uppercase text-neutral-400 tracking-wider">
                  Summary Spec
                </div>
                <p className="text-xs text-neutral-400 leading-normal">
                  {prodA.description}
                </p>
                <p className="text-xs text-neutral-400 leading-normal">
                  {prodB.description}
                </p>
              </div>

              {/* Add both to cart direct action row */}
              <div className="grid grid-cols-3 p-6 items-center gap-4 bg-neutral-50/50 dark:bg-[#070709]/50">
                <div></div>
                <div>
                  <button
                    onClick={() => {
                      addToCart(prodA, 1, "Standard");
                      setView("home");
                    }}
                    className="py-2.5 px-4 w-full rounded-xl bg-volt text-black text-xs font-mono font-bold tracking-tight shadow-md cursor-pointer"
                  >
                    Acquire Record A
                  </button>
                </div>
                <div>
                  <button
                    onClick={() => {
                      addToCart(prodB, 1, "Standard");
                      setView("home");
                    }}
                    className="py-2.5 px-4 w-full rounded-xl bg-volt text-black text-xs font-mono font-bold tracking-tight shadow-md cursor-pointer"
                  >
                    Acquire Record B
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        <div className="flex items-center gap-1.5 text-[9px] font-mono text-neutral-400 justify-center">
          <Shield className="w-3.5 h-3.5 text-volt" />
          <span>COMPARATIVE LEDGER RESOLUTION SYSTEM COMPLIANT WITH VERIFIED SPECS</span>
        </div>

      </div>
    </div>
  );
};
