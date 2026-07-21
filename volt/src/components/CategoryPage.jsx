import React, { useState, useEffect } from "react";
import { useMart } from "../context/MartContext.jsx";
import { ProductCard } from "./ProductCard.jsx";
import { 
  ArrowLeft, 
  Layers, 
  Sparkles, 
  ArrowUpDown, 
  Filter, 
  ChevronRight, 
  SlidersHorizontal,
  FolderOpen
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const CategoryPage = () => {
  const { 
    currentView, 
    setView, 
    products, 
    selectedCategory, 
    selectedBrand 
  } = useMart();

  // Local filter states
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeBrand, setActiveBrand] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // Synchronize when context values change
  useEffect(() => {
    if (selectedCategory) {
      setActiveCategory(selectedCategory);
    }
    if (selectedBrand) {
      setActiveBrand(selectedBrand);
    } else {
      setActiveBrand("All");
    }
  }, [selectedCategory, selectedBrand, currentView]);

  if (currentView !== "category") return null;

  // Extract all categories
  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  // Extract brands for the active category
  const filteredBrands = ["All", ...Array.from(new Set(
    products
      .filter(p => activeCategory === "All" || p.category === activeCategory)
      .map(p => p.brand)
  ))];

  // Filter and sort products
  let filteredProducts = products.filter(p => {
    const categoryMatch = activeCategory === "All" || p.category === activeCategory;
    const brandMatch = activeBrand === "All" || p.brand === activeBrand;
    return categoryMatch && brandMatch;
  });

  // Apply sorting
  if (sortBy === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  } else {
    // Featured/default: sort by trending then bestseller
    filteredProducts.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      if (a.trending && !b.trending) return -1;
      if (!a.trending && b.trending) return 1;
      return 0;
    });
  }

  // Back button handler
  const handleBackToStore = () => {
    setView("home");
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#070709] py-12 px-4 sm:px-6 lg:px-8 text-neutral-800 dark:text-neutral-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Breadcrumb */}
        <div className="text-left flex items-center justify-between">
          <button
            onClick={handleBackToStore}
            className="flex items-center gap-1.5 text-xs font-mono hover:text-volt transition-colors uppercase"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to storefront</span>
          </button>
          
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400">
            <span>VOLTMART</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-volt">{activeCategory.toUpperCase()}</span>
            {activeBrand !== "All" && (
              <>
                <ChevronRight className="w-3 h-3" />
                <span className="text-neutral-200">{activeBrand.toUpperCase()}</span>
              </>
            )}
          </div>
        </div>

        {/* Cinematic Header Block */}
        <div className="relative rounded-3xl overflow-hidden bg-neutral-900 text-white dark:bg-[#0c0c0f] border border-white/[0.04] p-8 md:p-12 text-left shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-volt/10 blur-[80px] pointer-events-none"></div>
          
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-volt uppercase tracking-wider">
              <FolderOpen className="w-4 h-4 text-volt" />
              <span>OFFICIAL REGISTRY SELECTION</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold font-display tracking-tight text-white uppercase">
              {activeCategory === "All" ? "Luxury Hardware Catalog" : activeCategory}
            </h1>
            <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
              Discover pristine devices, essentials, and equipment meticulously audited for high-density luxury standards.
            </p>
          </div>

          <div className="relative z-10 bg-black/40 border border-white/[0.06] backdrop-blur-md px-5 py-3.5 rounded-2xl flex flex-col items-center justify-center font-mono text-center shrink-0">
            <span className="text-[10px] text-neutral-400 uppercase tracking-widest leading-none">ITEMS FOUND</span>
            <span className="text-2xl font-black text-volt mt-1 leading-none">{filteredProducts.length}</span>
          </div>
        </div>

        {/* Sidebar and Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Controls Sidebar (Desktop) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Department categories select */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] p-6 rounded-3xl shadow-md space-y-4">
              <div className="flex items-center gap-2 border-b border-black/[0.05] dark:border-white/[0.05] pb-3 mb-1">
                <Layers className="w-4 h-4 text-volt" />
                <h3 className="text-xs font-bold font-mono uppercase tracking-widest">Departments</h3>
              </div>
              <div className="flex flex-col gap-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      setActiveBrand("All");
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl transition-all font-sans flex justify-between items-center ${
                      activeCategory === cat
                        ? "bg-volt/10 text-volt font-bold"
                        : "text-neutral-500 hover:text-neutral-800 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.02]"
                    }`}
                  >
                    <span>{cat}</span>
                    {activeCategory === cat && <span className="w-1.5 h-1.5 rounded-full bg-volt"></span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Exclusive Brand Filter */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] p-6 rounded-3xl shadow-md space-y-4">
              <div className="flex items-center gap-2 border-b border-black/[0.05] dark:border-white/[0.05] pb-3 mb-1">
                <Filter className="w-4 h-4 text-volt" />
                <h3 className="text-xs font-bold font-mono uppercase tracking-widest">Brand Registry</h3>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono tracking-wider uppercase">
                {filteredBrands.map((b) => (
                  <button
                    key={b}
                    onClick={() => setActiveBrand(b)}
                    className={`py-1.5 px-3 rounded-lg border transition-all ${
                      activeBrand === b
                        ? "bg-volt border-volt text-black font-black"
                        : "bg-neutral-50 dark:bg-white/[0.01] border-black/[0.05] dark:border-white/[0.04] text-neutral-400 hover:text-white hover:border-volt/30"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Product Grid Area */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Sorting & Stats Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-2xl gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <SlidersHorizontal className="w-4 h-4 text-volt" />
                <span>ACTIVE FILTERS: </span>
                <span className="text-neutral-800 dark:text-neutral-200 font-bold uppercase">{activeCategory}</span>
                {activeBrand !== "All" && (
                  <>
                    <span className="text-neutral-500">•</span>
                    <span className="text-volt font-bold uppercase">{activeBrand}</span>
                  </>
                )}
              </div>

              {/* Sorting selectors */}
              <div className="flex items-center gap-2 text-xs font-mono shrink-0 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-neutral-400 flex items-center gap-1"><ArrowUpDown className="w-3.5 h-3.5" /> SORT BY:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-neutral-50 dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] px-3 py-1.5 rounded-xl font-bold text-neutral-800 dark:text-white outline-none cursor-pointer"
                >
                  <option value="featured">Featured Standards</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Rating Metrics</option>
                </select>
              </div>
            </div>

            {/* Display list or empty state */}
            {filteredProducts.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((p) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard product={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="bg-white dark:bg-[#0c0c0f] border border-dashed border-black/10 dark:border-white/10 rounded-3xl py-20 px-4 text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-neutral-400 mx-auto">
                  <Layers className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold font-display text-neutral-900 dark:text-white">
                    No Matching Artifacts Found
                  </h4>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                    We could not identify any curated entries matching department "{activeCategory}" with brand "{activeBrand}".
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setActiveBrand("All");
                  }}
                  className="px-5 py-2.5 rounded-xl bg-volt text-black text-xs font-mono font-bold uppercase tracking-wider"
                >
                  Clear All Filters
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
