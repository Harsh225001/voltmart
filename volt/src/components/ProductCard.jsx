import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { Heart, ShoppingCart, Eye, Star } from "lucide-react";
import { motion } from "motion/react";

export const ProductCard = ({ product }) => {
  const { 
    setView, 
    toggleWishlist, 
    wishlist, 
    addToCart, 
    setQuickViewProductId 
  } = useMart();

  const [hovered, setHovered] = useState(false);
  
  const isWishlisted = wishlist.includes(product.id);
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const primaryImage = product.image;
  const secondaryImage = product.images[1] || product.image;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    // Default to first variant options if available
    const colorVar = product.variants?.find(v => v.type === "color")?.options[0] || "";
    const sizeVar = product.variants?.find(v => v.type === "size")?.options[0] || "";
    const storageVar = product.variants?.find(v => v.type === "storage")?.options[0] || "";
    
    const variantString = [colorVar, storageVar, sizeVar].filter(Boolean).join(" / ") || "Standard";
    addToCart(product, 1, variantString);
  };

  return (
    <motion.div
      id={`prod-card-${product.id}`}
      className="group relative bg-white dark:bg-[#0c0c0f] rounded-2xl overflow-hidden border border-black/[0.04] dark:border-white/[0.03] hover:border-volt/30 dark:hover:border-volt/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
    >
      
      {/* Product Image Stage */}
      <div 
        className="relative aspect-square w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 cursor-pointer"
        onClick={() => setView("product", product.id)}
      >
        {/* Hover image transition */}
        <img
          src={hovered ? secondaryImage : primaryImage}
          alt={product.name}
          className="w-full h-full object-cover transition-all duration-700 ease-out scale-100 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Badges Container */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {discountPercent > 0 && (
            <span className="bg-neutral-950 dark:bg-volt text-white dark:text-black text-[9px] font-mono font-black tracking-wider px-2 py-1 rounded-md uppercase">
              {discountPercent}% OFF
            </span>
          )}
          {product.bestSeller && (
            <span className="bg-white/90 dark:bg-neutral-800 text-neutral-800 dark:text-volt text-[9px] font-mono font-bold px-2 py-1 rounded-md shadow-sm">
              BEST SELLER
            </span>
          )}
          {product.stock <= 10 && product.stock > 0 && (
            <span className="bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm animate-pulse">
              LOW STOCK ({product.stock})
            </span>
          )}
        </div>

        {/* Floating action overlays */}
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          {/* Wishlist toggle */}
          <button
            id={`wishlist-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-xl border border-black/[0.05] dark:border-white/[0.1] backdrop-blur-md transition-all shadow-sm cursor-pointer ${
              isWishlisted 
                ? "bg-rose-500 text-white" 
                : "bg-white/80 dark:bg-neutral-950/80 text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-900"
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-white" : ""}`} />
          </button>

          {/* Quick View */}
          <button
            id={`quickview-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setQuickViewProductId(product.id);
            }}
            className="p-2 rounded-xl bg-white/80 dark:bg-neutral-950/80 border border-black/[0.05] dark:border-white/[0.1] backdrop-blur-md text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-900 transition-all shadow-sm cursor-pointer"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Description and metadata section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        
        <div className="space-y-1">
          {/* Brand Name */}
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono tracking-wider text-neutral-400 dark:text-neutral-500 uppercase font-medium">
              {product.brand}
            </span>
            {/* Rating */}
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-volt fill-volt" />
              <span className="text-[10px] font-mono font-bold text-neutral-700 dark:text-neutral-300">{product.rating}</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => setView("product", product.id)}
            className="text-sm font-bold font-display text-neutral-800 dark:text-white hover:text-volt dark:hover:text-volt cursor-pointer transition-colors line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Tagline snippet */}
          <p className="text-[11px] text-neutral-400 dark:text-neutral-500 line-clamp-1">
            {product.tagline}
          </p>
        </div>

        {/* Pricing & Add to Cart button */}
        <div className="pt-4 flex items-center justify-between border-t border-black/[0.03] dark:border-white/[0.03] mt-3">
          <div className="flex flex-col">
            <span className="text-sm font-bold font-mono text-neutral-900 dark:text-white">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[10px] text-neutral-400 line-through font-mono">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <motion.button
            id={`add-to-cart-${product.id}`}
            onClick={handleAddToCart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white/[0.05] dark:text-white hover:bg-volt hover:text-black dark:hover:bg-volt dark:hover:text-black transition-all flex items-center justify-center gap-1 cursor-pointer group/btn"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-neutral-300 group-hover/btn:text-black" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-0.5">ACQUIRE</span>
          </motion.button>
        </div>

      </div>

    </motion.div>
  );
};
