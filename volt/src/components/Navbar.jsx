import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  User, 
  Bell, 
  MapPin, 
  Globe, 
  Sun, 
  Moon, 
  ChevronDown, 
  Sparkles,
  Layers,
  Menu,
  X,
  Smartphone,
  Tv,
  Home as HomeIcon,
  ShoppingBag as BagIcon,
  Dumbbell,
  Clock,
  ShieldCheck,
  TrendingUp,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Navbar = () => {
  const {
    currentView,
    setView,
    isDarkMode,
    toggleDarkMode,
    activeLocation,
    setActiveLocation,
    activeLanguage,
    setActiveLanguage,
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    products,
    notifications,
    addNotification,
    markNotificationsAsRead,
    setCartOpen,
    currentUser
  } = useMart();

  const [isSearchFocused, setSearchFocused] = useState(false);
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isNotifOpen, setNotifOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setMegaMenuOpen] = useState(false);

  // Cart total items
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const unreadNotifs = notifications.filter(n => !n.read).length;

  // Search filter
  const filteredSuggestions = searchQuery.trim() 
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSuggestionClick = (pId) => {
    setView("product", pId);
    setSearchQuery("");
    setSearchFocused(false);
  };

  const categoriesList = [
    { name: "Mobiles & Tablets", icon: Smartphone },
    { name: "Electronics", icon: Tv },
    { name: "Home Appliances", icon: HomeIcon },
    { name: "Daily Essentials", icon: BagIcon },
    { name: "Sports & Fitness", icon: Dumbbell },
    { name: "Men's Lifestyle", icon: Award }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-[#0a0a0c]/80 border-b border-black/[0.04] dark:border-white/[0.04] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <motion.div 
              id="nav-logo"
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setView("home")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative w-9 h-9 rounded-xl bg-volt flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(0,255,102,0.4)]">
                <span className="text-black font-black font-display text-xl leading-none">V</span>
                <div className="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold font-display tracking-tight text-neutral-900 dark:text-white leading-none">
                  Volt<span className="text-volt">Mart</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase leading-none mt-1">
                  ELITE INDEX
                </span>
              </div>
            </motion.div>

            {/* Mega Menu Toggle (Desktop) */}
            <div className="hidden lg:block relative">
              <button 
                id="nav-mega-btn"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen(!isMegaMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-volt dark:hover:text-volt hover:bg-neutral-100 dark:hover:bg-white/[0.04] transition-all"
              >
                <Layers className="w-4 h-4" />
                <span>Categories</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180" : ""}`} />
              </button>
            </div>
          </div>

          {/* Search bar with instant suggestion engine */}
          <div className="hidden md:block flex-1 max-w-md mx-8 relative">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-neutral-500" />
              <input
                id="nav-search-input"
                type="text"
                placeholder="Search Nothing, Apple, Seiko, Sneakers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-xl bg-neutral-100 dark:bg-white/[0.05] border border-transparent focus:border-volt/30 focus:bg-white dark:focus:bg-[#121216] text-neutral-800 dark:text-white outline-none transition-all placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
              />
            </div>

            {/* Instant suggestion dropdown */}
            <AnimatePresence>
              {isSearchFocused && searchQuery.trim() && (
                <motion.div 
                  id="search-suggestions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 right-0 mt-2 p-2 rounded-2xl bg-white dark:bg-[#121216] border border-black/[0.06] dark:border-white/[0.06] shadow-2xl z-50 max-h-80 overflow-y-auto backdrop-blur-xl"
                >
                  <div className="px-3 py-1 text-[10px] font-mono tracking-wider text-neutral-400 uppercase border-b border-black/[0.04] dark:border-white/[0.04] mb-1">
                    Matching Artifacts
                  </div>
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((p) => (
                      <div
                        key={p.id}
                        onMouseDown={() => handleSuggestionClick(p.id)}
                        className="flex items-center gap-3 p-2 hover:bg-neutral-50 dark:hover:bg-white/[0.03] rounded-xl cursor-pointer transition-colors"
                      >
                        <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-neutral-100 dark:bg-neutral-800" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-neutral-800 dark:text-white truncate">{p.name}</h4>
                          <p className="text-[10px] text-neutral-400 truncate">{p.category} • {p.brand}</p>
                        </div>
                        <div className="text-xs font-mono font-bold text-volt">
                          ₹{p.price.toLocaleString("en-IN")}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-3 text-center text-xs text-neutral-400">
                      No curated matching items. Try "Nothing" or "iPhone".
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick utility controllers */}
          <div className="hidden sm:flex items-center gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400 border-r border-black/[0.06] dark:border-white/[0.06] pr-4 mr-1">
            {/* Location Selector (Blinkit Vibe) */}
            <div className="relative group cursor-pointer flex items-center gap-1 hover:text-neutral-800 dark:hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5 text-volt" />
              <span className="truncate max-w-[80px]">{activeLocation}</span>
              <ChevronDown className="w-3 h-3" />
              
              {/* Dropdown menu */}
              <div className="absolute top-full left-0 mt-2 w-40 bg-white dark:bg-[#121216] border border-black/[0.06] dark:border-white/[0.06] rounded-xl p-1.5 shadow-xl hidden group-hover:block z-50">
                {["Delhi NCR", "Mumbai, MH", "Bengaluru, KA", "Pune, MH"].map(loc => (
                  <button
                    key={loc}
                    onClick={() => {
                      setActiveLocation(loc);
                      addNotification("Location Updated", `Deliveries now calculated for ${loc}.`);
                    }}
                    className={`w-full text-left px-2 py-1.5 rounded-lg hover:bg-neutral-50 dark:hover:bg-white/[0.03] transition-colors ${activeLocation === loc ? "text-volt" : "text-neutral-700 dark:text-neutral-300"}`}
                  >
                    {loc}
                  </button>
                ))}
              </div>
            </div>

            {/* Language Selector */}
            <div className="relative group cursor-pointer flex items-center gap-1 hover:text-neutral-800 dark:hover:text-white transition-colors">
              <Globe className="w-3.5 h-3.5" />
              <span>{activeLanguage}</span>
              <ChevronDown className="w-3 h-3" />

              <div className="absolute top-full right-0 mt-2 w-28 bg-white dark:bg-[#121216] border border-black/[0.06] dark:border-white/[0.06] rounded-xl p-1.5 shadow-xl hidden group-hover:block z-50">
                {["EN", "HI", "KN"].map(lang => (
                  <button
                    key={lang}
                    onClick={() => setActiveLanguage(lang)}
                    className={`w-full text-left px-2 py-1.5 rounded-lg hover:bg-neutral-50 dark:hover:bg-white/[0.03] transition-colors ${activeLanguage === lang ? "text-volt" : "text-neutral-700 dark:text-neutral-300"}`}
                  >
                    {lang === "EN" ? "English" : lang === "HI" ? "हिन्दी" : "ಕನ್ನಡ"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Icon Indicators */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Dark Mode Toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.05] hover:text-volt dark:hover:text-volt transition-colors"
              title="Toggle Vibe"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                id="notif-bell-btn"
                onClick={() => {
                  setNotifOpen(!isNotifOpen);
                  if (!isNotifOpen) markNotificationsAsRead();
                }}
                className="p-2.5 rounded-xl text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.05] hover:text-volt dark:hover:text-volt transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-volt shadow-[0_0_10px_#00ff66]"></span>
                )}
              </button>

              {/* Notifications Dropdown */}
              <AnimatePresence>
                {isNotifOpen && (
                  <motion.div
                    id="notif-dropdown"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#121216] border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-4 shadow-2xl z-50 backdrop-blur-xl"
                  >
                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-black/[0.04] dark:border-white/[0.04]">
                      <h4 className="text-xs font-bold font-display text-neutral-800 dark:text-white">Volt Signals</h4>
                      <span className="text-[9px] font-mono bg-volt/15 text-volt px-1.5 py-0.5 rounded-full">ACTIVE</span>
                    </div>
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {notifications.map(n => (
                        <div key={n.id} className="text-left group">
                          <h5 className="text-xs font-semibold text-neutral-800 dark:text-white flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-volt" />
                            {n.title}
                          </h5>
                          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                            {n.message}
                          </p>
                          <span className="text-[9px] font-mono text-neutral-400 mt-1.5 block">{n.date}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist Link */}
            <button
              id="wishlist-btn"
              onClick={() => setView("account")}
              className="p-2.5 rounded-xl text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.05] hover:text-rose-500 dark:hover:text-rose-400 relative transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[9px] font-bold font-mono bg-rose-500 text-white rounded-full px-1">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Icon with Cart Drawer Slider trigger */}
            <button
              id="cart-toggle-btn"
              onClick={() => setCartOpen(true)}
              className="p-2.5 rounded-xl bg-neutral-900 text-white dark:bg-volt dark:text-black hover:bg-neutral-800 dark:hover:bg-volt/90 relative shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:shadow-[0_4px_12px_rgba(0,255,102,0.2)] flex items-center gap-1.5 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-bold font-mono hidden md:block">{cartCount}</span>
              {cartCount > 0 && (
                <span className="absolute md:hidden -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center text-[9px] font-bold font-mono bg-red-500 text-white dark:bg-neutral-900 dark:text-white rounded-full px-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Profile dropdown or admin switch */}
            <div className="relative">
              <button
                id="profile-dropdown-btn"
                onClick={() => setProfileOpen(!isProfileOpen)}
                className="p-1 rounded-full border border-black/[0.06] dark:border-white/[0.1] hover:border-volt transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden flex items-center justify-center">
                  <User className="w-4 h-4 text-neutral-500" />
                </div>
              </button>

              {/* Profile Dropdown panel */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    id="profile-dropdown"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute right-0 mt-3 w-56 bg-white dark:bg-[#121216] border border-black/[0.06] dark:border-white/[0.06] rounded-2xl p-2.5 shadow-2xl z-50 text-left"
                  >
                    <div className="p-3 border-b border-black/[0.04] dark:border-white/[0.04] mb-1">
                      <p className="text-xs font-bold text-neutral-800 dark:text-white truncate">{currentUser.name}</p>
                      <p className="text-[10px] text-neutral-400 truncate mt-0.5">{currentUser.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setView("account");
                        setProfileOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs rounded-xl text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      My Dashboard
                    </button>
                    <button
                      onClick={() => {
                        setView("compare");
                        setProfileOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs rounded-xl text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      Product Comparison
                    </button>
                    <div className="border-t border-black/[0.04] dark:border-white/[0.04] my-1"></div>
                    <button
                      onClick={() => {
                        setView("admin");
                        setProfileOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold rounded-xl text-volt bg-volt/10 hover:bg-volt/20 transition-colors flex items-center justify-between"
                    >
                      <span>Admin Control</span>
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl md:hidden text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/[0.05]"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Desktop Category Mega Menu (Shown under Navbar) */}
      <AnimatePresence>
        {isMegaMenuOpen && (
          <motion.div
            id="mega-menu"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            onMouseLeave={() => setMegaMenuOpen(false)}
            className="absolute left-0 right-0 bg-white dark:bg-[#0c0c0f] border-b border-black/[0.05] dark:border-white/[0.05] shadow-2xl z-40 py-8"
          >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-6 gap-6">
              {categoriesList.map((cat, idx) => {
                const Icon = cat.icon;
                const matches = products.filter(p => p.category === cat.name);
                return (
                  <div key={idx} className="space-y-4">
                    <button
                      onClick={() => {
                        setView("category", null, cat.name);
                        setMegaMenuOpen(false);
                      }}
                      className="flex items-center gap-2 font-display font-bold text-sm text-neutral-900 dark:text-white hover:text-volt transition-colors"
                    >
                      <Icon className="w-4 h-4 text-volt" />
                      <span>{cat.name}</span>
                    </button>
                    <ul className="space-y-2 text-xs text-neutral-500 dark:text-neutral-400">
                      {Array.from(new Set(matches.map(m => m.brand))).slice(0, 4).map((brand, bIdx) => (
                        <li key={bIdx}>
                          <button
                            onClick={() => {
                              setView("category", null, cat.name, brand);
                              setMegaMenuOpen(false);
                            }}
                            className="hover:text-volt transition-colors text-left"
                          >
                            {brand} Exclusive
                          </button>
                        </li>
                      ))}
                      <li>
                        <button
                          onClick={() => {
                            setView("category", null, cat.name);
                            setMegaMenuOpen(false);
                          }}
                          className="text-volt font-medium hover:underline text-[11px]"
                        >
                          Explore All ({matches.length})
                        </button>
                      </li>
                    </ul>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-black/[0.05] dark:border-white/[0.05] bg-white dark:bg-[#0a0a0c] overflow-hidden"
          >
            <div className="px-4 py-6 space-y-6">
              {/* Simple Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded-lg bg-neutral-100 dark:bg-white/[0.05] text-neutral-800 dark:text-white outline-none"
                />
              </div>

              {/* Core categories list */}
              <div className="space-y-3">
                <p className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase">Artifact Departments</p>
                <div className="grid grid-cols-2 gap-2">
                  {categoriesList.map((cat, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setView("category", null, cat.name);
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 dark:bg-white/[0.02] hover:bg-neutral-100 dark:hover:bg-white/[0.05] text-left text-xs font-semibold text-neutral-800 dark:text-white transition-colors"
                    >
                      <cat.icon className="w-3.5 h-3.5 text-volt" />
                      <span className="truncate">{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div className="pt-4 border-t border-black/[0.04] dark:border-white/[0.04] space-y-2 text-xs text-neutral-600 dark:text-neutral-400">
                <div className="flex justify-between py-1.5" onClick={() => { setView("account"); setMobileMenuOpen(false); }}>
                  <span>Track Timeline</span>
                  <Clock className="w-4 h-4" />
                </div>
                <div className="flex justify-between py-1.5" onClick={() => { setView("compare"); setMobileMenuOpen(false); }}>
                  <span>Product Compare</span>
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div className="flex justify-between py-1.5 text-volt font-bold" onClick={() => { setView("admin"); setMobileMenuOpen(false); }}>
                  <span>Admin Dashboard</span>
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
