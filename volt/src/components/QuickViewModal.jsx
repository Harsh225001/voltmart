import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { X, Star, Shield, Truck, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const QuickViewModal = () => {
  const { 
    quickViewProductId, 
    setQuickViewProductId, 
    products, 
    addToCart 
  } = useMart();

  const product = products.find(p => p.id === quickViewProductId);
  
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [pincode, setPincode] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState(null);
  const [variantsState, setVariantsState] = useState({});

  if (!product) return null;

  const handleVariantSelect = (type, val) => {
    setVariantsState(prev => ({ ...prev, [type]: val }));
  };

  const checkPincode = (e) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode)) {
      if (pincode.startsWith("400")) {
        setDeliveryStatus("Mumbai Hub Detected: Premium express next-morning delivery available! COD supported.");
      } else if (pincode.startsWith("110") || pincode.startsWith("560")) {
        setDeliveryStatus("Express Zone Detected: Guaranteed dispatch in 4 hours. Delivery in 24 hours.");
      } else {
        setDeliveryStatus(`Standard Zone: Delivery in ${product.estimatedDeliveryDays + 1} days via VoltExpress Priority.`);
      }
    } else {
      setDeliveryStatus("Please enter a valid 6-digit Indian pincode.");
    }
  };

  const handleAdd = () => {
    const variantString = Object.values(variantsState).join(" / ") || "Standard";
    addToCart(product, 1, variantString);
    setQuickViewProductId(null);
  };

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop glassmorphism blur */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProductId(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-md"
        ></motion.div>

        {/* Modal Window Container */}
        <motion.div
          id="quickview-modal-window"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25 }}
          className="relative w-full max-w-4xl bg-white dark:bg-[#0a0a0c] rounded-3xl overflow-hidden shadow-2xl border border-black/[0.06] dark:border-white/[0.06] z-10 grid grid-cols-1 md:grid-cols-2 text-left animate-fade-in"
        >
          {/* Close trigger */}
          <button
            onClick={() => setQuickViewProductId(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-neutral-100 dark:bg-white/[0.05] text-neutral-500 hover:text-neutral-900 dark:hover:text-white z-20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Column 1: Image Gallery */}
          <div className="p-6 bg-neutral-50 dark:bg-[#070709] flex flex-col justify-between border-r border-black/[0.04] dark:border-white/[0.04]">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-white dark:bg-neutral-950 flex items-center justify-center border border-black/[0.04] dark:border-white/[0.04]">
              <img
                src={product.images[selectedImageIdx] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {discountPercent > 0 && (
                <span className="absolute top-4 left-4 bg-volt text-black text-[10px] font-mono font-black px-2.5 py-1 rounded-md uppercase">
                  {discountPercent}% SAVED
                </span>
              )}
            </div>

            {/* Thumbnail Selectors */}
            {product.images.length > 1 && (
              <div className="flex gap-2.5 mt-4 overflow-x-auto py-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-14 h-14 rounded-lg overflow-hidden border-2 bg-white dark:bg-neutral-950 transition-all cursor-pointer ${
                      selectedImageIdx === idx ? "border-volt scale-105" : "border-transparent opacity-60"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Details Pane */}
          <div className="p-6 md:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div className="space-y-6">
              
              {/* Header */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-volt uppercase bg-volt/10 px-2 py-0.5 rounded">
                  {product.brand} EXCLUSIVE
                </span>
                <h2 className="text-xl md:text-2xl font-bold font-display text-neutral-900 dark:text-white mt-2">
                  {product.name}
                </h2>
                <p className="text-xs text-neutral-400 dark:text-neutral-500 font-medium">
                  {product.tagline}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-volt fill-volt" : "text-neutral-300"}`} />
                    ))}
                  </div>
                  <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono font-bold">
                    {product.rating} ({product.reviewCount} members)
                  </span>
                </div>
              </div>

              {/* Pricing */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-black font-mono text-neutral-900 dark:text-white">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-neutral-400 line-through font-mono">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* Description features */}
              <div className="space-y-2">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Variants Configuration */}
              {product.variants && product.variants.map((variant, vIdx) => (
                <div key={vIdx} className="space-y-2 text-xs">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest block">
                    SELECT {variant.type}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {variant.options.map((opt, oIdx) => {
                      const isActive = variantsState[variant.type] === opt || (!variantsState[variant.type] && oIdx === 0);
                      // Set default on load if empty
                      if (!variantsState[variant.type] && oIdx === 0) {
                        setTimeout(() => handleVariantSelect(variant.type, opt), 0);
                      }
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleVariantSelect(variant.type, opt)}
                          className={`px-3 py-1.5 text-xs rounded-xl font-mono font-medium transition-all cursor-pointer ${
                            isActive
                              ? "bg-volt text-black font-bold border-volt"
                              : "bg-neutral-50 dark:bg-white/[0.03] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.05] border border-black/[0.05] dark:border-white/[0.05]"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Delivery Estimation form */}
              <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.04] space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-neutral-700 dark:text-neutral-300">
                  <Truck className="w-4 h-4 text-volt" />
                  <span>PINCODE CHECK</span>
                </div>
                <form onSubmit={checkPincode} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter 6-digit Pincode (e.g. 400013)"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg bg-white dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] text-neutral-800 dark:text-white outline-none focus:border-volt/40"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-volt dark:text-black font-mono font-bold text-xs cursor-pointer"
                  >
                    Check
                  </button>
                </form>
                {deliveryStatus && (
                  <p className="text-[10px] font-mono leading-normal text-volt animate-fade-in">
                    {deliveryStatus}
                  </p>
                )}
              </div>

            </div>

            {/* Action CTA */}
            <div className="pt-6 border-t border-black/[0.04] dark:border-white/[0.04] mt-6">
              <motion.button
                id="quick-add-to-cart-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                className="w-full py-4 rounded-xl bg-volt text-black font-display font-black text-sm flex items-center justify-center gap-2 hover:bg-volt/90 transition-all shadow-[0_4px_20px_rgba(0,255,102,0.25)] cursor-pointer"
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                <span>Acquire Artifact</span>
              </motion.button>
              <div className="flex justify-center gap-4 mt-3 text-[10px] font-mono text-neutral-400">
                <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-volt" /> Genuine Brand Warranty</span>
                <span>•</span>
                <span>15 Days Easy Exchanges</span>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
