import React, { useState, useEffect } from "react";
import { useMart } from "../context/MartContext.jsx";
import { 
  ArrowLeft, 
  Star, 
  Truck, 
  ShieldCheck, 
  RefreshCw, 
  ShoppingCart, 
  HelpCircle, 
  Tag,
  ChevronDown
} from "lucide-react";
import { motion } from "motion/react";

export const ProductPage = () => {
  const {
    currentView,
    selectedProductId,
    setView,
    products,
    addToCart,
    addToRecentlyViewed
  } = useMart();

  const product = products.find(p => p.id === selectedProductId);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [pincodeVal, setPincodeVal] = useState("");
  const [deliveryOutput, setDeliveryOutput] = useState(null);
  const [selectedVariantOpts, setSelectedVariantOpts] = useState({});
  const [faqOpenIdx, setFaqOpenIdx] = useState(null);

  // Add to recently viewed on render
  useEffect(() => {
    if (product) {
      addToRecentlyViewed(product.id);
      setActiveImageIdx(0);
      setDeliveryOutput(null);
    }
  }, [selectedProductId]);

  if (currentView !== "product" || !product) return null;

  const handleVariantSelect = (type, val) => {
    setSelectedVariantOpts(prev => ({ ...prev, [type]: val }));
  };

  const handleAdd = () => {
    const variantStr = Object.values(selectedVariantOpts).join(" / ") || "Standard";
    addToCart(product, 1, variantStr);
  };

  const checkPincode = (e) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincodeVal)) {
      if (pincodeVal.startsWith("400")) {
        setDeliveryOutput("Priority Hub Detected: Blitz next-day priority delivery before 12:00 PM available!");
      } else if (pincodeVal.startsWith("110") || pincodeVal.startsWith("560")) {
        setDeliveryOutput("Fast Dispatch Zone: Delivery guaranteed in 24 hours.");
      } else {
        setDeliveryOutput(`Standard Speed: Delivered in ${product.estimatedDeliveryDays} days by VoltExpress Air.`);
      }
    } else {
      setDeliveryOutput("Invalid PIN formatting. Please input a valid 6-digit Indian PIN code.");
    }
  };

  // Find category peers for recommendations (excluding current product)
  const relatedArtifacts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#070709] py-12 px-4 sm:px-6 lg:px-8 text-neutral-800 dark:text-neutral-200 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Back navigation */}
        <div className="text-left">
          <button
            onClick={() => setView("home")}
            className="flex items-center gap-1.5 text-xs font-mono hover:text-volt transition-colors uppercase cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to collection</span>
          </button>
        </div>

        {/* Main Product Theater Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Image Theater and thumb selector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-square rounded-3xl overflow-hidden bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] flex items-center justify-center p-6 shadow-md relative">
              <img
                src={product.images[activeImageIdx] || product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-2xl"
                referrerPolicy="no-referrer"
              />
              {discountPercent > 0 && (
                <span className="absolute top-6 left-6 bg-volt text-black text-[10px] font-mono font-black px-2.5 py-1 rounded-md uppercase">
                  {discountPercent}% SAVED
                </span>
              )}
            </div>

            {/* Thumbnail horizontal tray */}
            {product.images.length > 1 && (
              <div className="flex gap-3 justify-center">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-16 h-16 rounded-2xl overflow-hidden border-2 bg-white dark:bg-neutral-950 transition-all cursor-pointer ${
                      activeImageIdx === idx ? "border-volt scale-105" : "border-transparent opacity-60"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Spec details and actions pane */}
          <div className="lg:col-span-6 text-left space-y-6">
            
            {/* Header Identity */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-volt bg-volt/10 px-2.5 py-1 rounded-md uppercase font-bold">
                {product.brand} EXCLUSIVE
              </span>
              <h1 className="text-3xl font-extrabold font-display text-neutral-900 dark:text-white leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-neutral-400 font-medium">
                {product.tagline}
              </p>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-volt fill-volt" : "text-neutral-300"}`} />
                  ))}
                </div>
                <span className="text-xs text-neutral-500 font-mono font-bold">
                  {product.rating} ({product.reviewCount} members audited)
                </span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-4 py-4 border-y border-black/[0.04] dark:border-white/[0.04]">
              <span className="text-3xl font-black font-mono text-neutral-900 dark:text-white">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-base text-neutral-400 line-through font-mono">
                  ₹{product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            {/* General Description */}
            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {product.description}
            </p>

            {/* Dynamic Variant Selector (color, storage, size) */}
            {product.variants && product.variants.map((v, vIdx) => (
              <div key={vIdx} className="space-y-2 text-xs">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest block">
                  Select {v.type}
                </span>
                <div className="flex flex-wrap gap-2">
                  {v.options.map((opt, oIdx) => {
                    const isActive = selectedVariantOpts[v.type] === opt || (!selectedVariantOpts[v.type] && oIdx === 0);
                    // Pre-fill first options as default on mount if not selected
                    if (!selectedVariantOpts[v.type] && oIdx === 0) {
                      setTimeout(() => handleVariantSelect(v.type, opt), 0);
                    }
                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleVariantSelect(v.type, opt)}
                        className={`px-3.5 py-2 font-mono font-bold text-xs rounded-xl border transition-all cursor-pointer ${
                          isActive
                            ? "bg-volt text-black border-volt"
                            : "bg-white dark:bg-[#0c0c0f] border-black/[0.05] dark:border-white/[0.05] hover:border-volt/40"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Delivery Predictor tool */}
            <div className="p-4 rounded-2xl bg-neutral-100/50 dark:bg-white/[0.01] border border-black/[0.04] dark:border-white/[0.04] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-700 dark:text-neutral-300">
                <Truck className="w-4 h-4 text-volt" />
                <span>VOLTEXPRESS HUB DISPATCH PROJECTION</span>
              </div>
              <form onSubmit={checkPincode} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter Indian 6-digit Pincode (e.g. 400013)"
                  value={pincodeVal}
                  onChange={(e) => setPincodeVal(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] text-neutral-800 dark:text-white outline-none focus:border-volt/30 text-xs"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-volt dark:text-black font-mono font-bold text-xs cursor-pointer"
                >
                  Predict Delivery
                </button>
              </form>
              {deliveryOutput && (
                <p className="text-[11px] font-mono leading-normal text-volt">
                  {deliveryOutput}
                </p>
              )}
            </div>

            {/* Action Buttons: Add to Cart */}
            <div className="pt-4 border-t border-black/[0.04] dark:border-white/[0.04] flex gap-4">
              <motion.button
                id="pdp-add-to-cart-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                className="flex-1 py-4 rounded-xl bg-volt text-black font-display font-black text-sm flex items-center justify-center gap-2 hover:bg-volt/95 shadow-[0_4px_20px_rgba(0,255,102,0.35)] cursor-pointer"
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                <span>Acquire Artifact</span>
              </motion.button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center text-[10px] font-mono text-neutral-400 pt-2">
              <div className="space-y-1">
                <ShieldCheck className="w-4 h-4 text-volt mx-auto" />
                <p className="font-bold text-neutral-700 dark:text-neutral-300">Hub Warranted</p>
                <p>12 Months Guarantee</p>
              </div>
              <div className="space-y-1">
                <RefreshCw className="w-4 h-4 text-volt mx-auto" />
                <p className="font-bold text-neutral-700 dark:text-neutral-300">Replacement</p>
                <p>15 Day Handback</p>
              </div>
              <div className="space-y-1">
                <Tag className="w-4 h-4 text-volt mx-auto" />
                <p className="font-bold text-neutral-700 dark:text-neutral-300">Cashback</p>
                <p>Flat 15% Member Rebate</p>
              </div>
            </div>

          </div>

        </div>

        {/* Technical Specification details Table */}
        {product.specifications && (
          <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 md:p-8 text-left space-y-4 shadow-lg">
            <div>
              <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white uppercase tracking-wider">
                Technical Specifications
              </h3>
              <p className="text-xs text-neutral-400">Exact component parameters and performance metrics.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-black/[0.03] dark:border-white/[0.03]">
                  <span className="text-neutral-400 font-mono uppercase text-[10px]">{key}</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQ Accordion Section */}
        <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 md:p-8 text-left space-y-4 shadow-lg">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-volt" />
            <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white">
              Acquisition Q&A Ledger
            </h3>
          </div>
          
          <div className="space-y-3">
            {[
              { q: "Is cash on delivery supported on priority shipments?", a: "Yes, VoltMart priority dispatches support cash or digital-UPI upon delivery check across all Mumbai and state capitals." },
              { q: "How does the flat 15% cashback apply?", a: "Use checkout token VOLTELITE. The rebate clears instantly from your gross final outlay ledger upon authentication." },
              { q: "Can I replace the hardware if specifications don't match?", a: "Absolutely. We support a 15-day no-questions-asked swap out across all elite products." }
            ].map((faq, idx) => {
              const isOpen = faqOpenIdx === idx;
              return (
                <div key={idx} className="border-b border-black/[0.04] dark:border-white/[0.03] pb-3 last:border-b-0 last:pb-0">
                  <button
                    onClick={() => setFaqOpenIdx(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center py-2 text-xs font-bold text-neutral-800 dark:text-white hover:text-volt text-left cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-neutral-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <p className="text-xs text-neutral-400 leading-relaxed mt-1 animate-fade-in pl-1">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RELATED PEERS SUGGESTIONS */}
        {relatedArtifacts.length > 0 && (
          <div className="space-y-6">
            <div className="text-left">
              <h3 className="text-lg font-bold font-display text-neutral-900 dark:text-white">
                Peers from the Same Registry
              </h3>
              <p className="text-xs text-neutral-400">Other curated equipment aligned with your category view.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedArtifacts.map((peer) => (
                <div
                  key={peer.id}
                  onClick={() => setView("product", peer.id)}
                  className="p-4 rounded-3xl bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] cursor-pointer group text-left space-y-3 shadow-md hover:border-volt/30 transition-all"
                >
                  <div className="aspect-square w-full rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                    <img src={peer.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest">{peer.brand}</span>
                    <h4 className="text-xs font-bold text-neutral-800 dark:text-white truncate group-hover:text-volt">{peer.name}</h4>
                    <p className="text-xs font-mono font-bold text-volt">₹{peer.price.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
