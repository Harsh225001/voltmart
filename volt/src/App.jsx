import React from "react";
import { MartProvider, useMart } from "./context/MartContext.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { HomePage } from "./pages/HomePage.jsx";
import { ProductPage } from "./components/ProductPage.jsx";
import { ComparePage } from "./components/ComparePage.jsx";
import { CheckoutModal } from "./components/CheckoutModal.jsx";
import { AdminDashboard } from "./components/AdminDashboard.jsx";
import { UserDashboard } from "./components/UserDashboard.jsx";
import { CategoryPage } from "./components/CategoryPage.jsx";
import { CartDrawer } from "./components/CartDrawer.jsx";
import { QuickViewModal } from "./components/QuickViewModal.jsx";
import { AIChatbot } from "./components/AIChatbot.jsx";
import { X, Sparkles, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const AppContent = () => {
  const { currentView, notifications, removeNotification } = useMart();

  return (
    <div className="min-h-screen text-neutral-800 dark:text-neutral-200 bg-neutral-50 dark:bg-[#070709] transition-colors duration-300 font-sans selection:bg-volt selection:text-black">
      
      {/* 1. Sticky transparent navigation header */}
      <Navbar />

      {/* 2. Main screen portal router */}
      <main className="pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {currentView === "home" && <HomePage />}
            {currentView === "product" && <ProductPage />}
            {currentView === "category" && <CategoryPage />}
            {currentView === "compare" && <ComparePage />}
            {currentView === "checkout" && <CheckoutModal />}
            {currentView === "admin" && <AdminDashboard />}
            {currentView === "account" && <UserDashboard />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Floating Overlay Triggers & Drawers */}
      <CartDrawer />
      <QuickViewModal />
      <AIChatbot />

      {/* 4. Elegant Toast Notifications Dock (CRED/Nothing-style top-right alert) */}
      <div className="fixed top-6 right-6 z-55 max-w-sm space-y-3 pointer-events-none">
        <AnimatePresence>
          {notifications.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: 50 }}
              transition={{ type: "spring", damping: 20 }}
              className="pointer-events-auto flex items-center gap-3 p-4 rounded-2xl bg-black text-white border border-white/[0.08] dark:bg-[#0c0c0f] dark:border-volt/20 shadow-2xl relative overflow-hidden"
            >
              {/* Glowing side accent */}
              <div className="absolute top-0 left-0 bottom-0 w-1 bg-volt shadow-[0_0_8px_#00ff66]"></div>

              <div className="w-6 h-6 rounded-lg bg-volt/10 flex items-center justify-center text-volt shrink-0">
                <Check className="w-4 h-4 font-black" />
              </div>

              <div className="flex-1 min-w-0 text-left">
                <h4 className="text-xs font-bold font-display text-white">{toast.title}</h4>
                <p className="text-[10px] text-neutral-400 mt-0.5">{toast.description}</p>
              </div>

              <button
                onClick={() => removeNotification(toast.id)}
                className="p-1 rounded-md text-neutral-500 hover:text-white hover:bg-white/5 shrink-0 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
};

export default function App() {
  return (
    <MartProvider>
      <AppContent />
    </MartProvider>
  );
}
