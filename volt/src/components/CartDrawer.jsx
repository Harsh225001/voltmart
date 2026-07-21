import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { X, Trash2, ArrowRight, ShoppingBag, ShieldCheck, Tag, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const CartDrawer = () => {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    setView,
    promoCode,
    applyPromoCode,
    toggleWishlist
  } = useMart();

  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState(null);

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 1000;
  const deliveryCharge = subtotal > freeShippingThreshold || subtotal === 0 ? 0 : 99;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const amountNeededForFreeShipping = freeShippingThreshold - subtotal;

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    setCouponError(null);
    if (!couponInput.trim()) return;

    const success = applyPromoCode(couponInput);
    if (success) {
      setCouponInput("");
    } else {
      setCouponError("Invalid or expired coupon token.");
    }
  };

  const finalDiscount = promoCode ? Math.round(subtotal * 0.15) : 0;
  const totalAmount = subtotal - finalDiscount + deliveryCharge;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        ></motion.div>

        {/* Drawer slide stage */}
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            id="cart-drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="w-screen max-w-md bg-white dark:bg-[#0a0a0c] border-l border-black/[0.05] dark:border-white/[0.05] shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-black/[0.04] dark:border-white/[0.04] flex justify-between items-center bg-neutral-50 dark:bg-neutral-950">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-volt" />
                <h3 className="text-sm font-bold font-display text-neutral-800 dark:text-white">Volt Acquisition Bag</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.05] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Free Shipping Indicator */}
              {subtotal > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] font-mono text-neutral-500">
                    {subtotal >= freeShippingThreshold ? (
                      <span className="text-volt font-bold">Elite Free Delivery Activated!</span>
                    ) : (
                      <span>Add <strong>₹{amountNeededForFreeShipping}</strong> more for free delivery</span>
                    )}
                    <span>₹{subtotal} / ₹{freeShippingThreshold}</span>
                  </div>
                  <div className="w-full bg-neutral-100 dark:bg-neutral-900 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-volt h-full rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(0,255,102,0.4)]" 
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>
                </div>
              )}

              {/* Items List */}
              {cart.length > 0 ? (
                <div className="space-y-4">
                  {cart.map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-4 p-3 rounded-2xl bg-neutral-50 dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.03] group relative"
                    >
                      {/* Thumbnail */}
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-16 h-16 object-cover rounded-xl bg-white dark:bg-neutral-950"
                        referrerPolicy="no-referrer"
                      />

                      {/* Info & Quantity controls */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <h4 className="text-xs font-bold text-neutral-800 dark:text-white truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-neutral-400 font-mono">
                          Variant: {item.selectedVariant}
                        </p>
                        
                        <div className="flex items-center justify-between pt-1">
                          {/* Quantity selector */}
                          <div className="flex items-center gap-2 border border-black/[0.05] dark:border-white/[0.06] rounded-lg bg-white dark:bg-neutral-950 px-1">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.selectedVariant, item.quantity - 1)}
                              className="px-1.5 py-0.5 text-xs text-neutral-400 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
                            >
                              -
                            </button>
                            <span className="text-[11px] font-mono font-bold text-neutral-700 dark:text-neutral-300 w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.selectedVariant, item.quantity + 1)}
                              className="px-1.5 py-0.5 text-xs text-neutral-400 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                          
                          {/* Item Price */}
                          <div className="text-xs font-mono font-bold text-neutral-900 dark:text-white">
                            ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                          </div>
                        </div>
                      </div>

                      {/* Secondary interactions (Wishlist & Trash) */}
                      <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity absolute right-2 top-2">
                        <button
                          onClick={() => toggleWishlist(item.product.id)}
                          className="p-1 rounded bg-white dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.04] text-neutral-400 hover:text-rose-500 cursor-pointer"
                        >
                          <Heart className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedVariant)}
                          className="p-1 rounded bg-white dark:bg-neutral-900 border border-black/[0.04] dark:border-white/[0.04] text-neutral-400 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-white/[0.03] flex items-center justify-center mx-auto text-neutral-400">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-bold text-neutral-700 dark:text-neutral-300">Your bag is empty</h4>
                  <p className="text-xs text-neutral-400 max-w-[200px] mx-auto">Explore our curated tech arrays to acquire premium luxury gear.</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-4 py-2 text-xs font-mono font-bold text-black bg-volt rounded-xl hover:bg-volt/95 cursor-pointer"
                  >
                    Start Browsing
                  </button>
                </div>
              )}

              {/* Promo Code Drawer entry */}
              {subtotal > 0 && (
                <div className="pt-4 border-t border-black/[0.04] dark:border-white/[0.04] space-y-3 text-left">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-400">
                    <Tag className="w-3.5 h-3.5 text-volt" />
                    <span>APPLY PROMO TOKEN</span>
                  </div>
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. VOLTELITE"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-neutral-100 dark:bg-white/[0.05] text-neutral-800 dark:text-white outline-none focus:border-volt/30"
                    />
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-xl bg-neutral-900 text-white dark:bg-white/[0.1] text-xs font-mono font-bold cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                  {promoCode && (
                    <div className="flex justify-between items-center bg-volt/10 border border-volt/20 px-3 py-1.5 rounded-xl text-xs">
                      <span className="font-mono font-bold text-volt">Promo {promoCode} Active!</span>
                      <span className="text-[10px] text-neutral-400 font-medium">15% off applied</span>
                    </div>
                  )}
                  {couponError && (
                    <p className="text-[10px] font-mono text-red-500">{couponError}</p>
                  )}
                </div>
              )}

            </div>

            {/* Checkout Pricing footer */}
            {subtotal > 0 && (
              <div className="px-6 py-6 border-t border-black/[0.05] dark:border-white/[0.05] space-y-4 bg-neutral-50 dark:bg-[#070709]">
                <div className="space-y-1.5 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-neutral-800 dark:text-white font-bold">₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  {finalDiscount > 0 && (
                    <div className="flex justify-between text-volt">
                      <span>Promo Discount (15%)</span>
                      <span>-₹{finalDiscount.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Delivery Charge</span>
                    <span className="text-neutral-800 dark:text-white">
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  <div className="border-t border-black/[0.05] dark:border-white/[0.05] my-2"></div>
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-neutral-800 dark:text-white">Volt Final Outlay</span>
                    <span className="text-volt font-black font-mono">₹{totalAmount.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                {/* Secure checkout triggers */}
                <motion.button
                  id="checkout-trigger-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setView("checkout");
                    setCartOpen(false);
                  }}
                  className="w-full py-4 rounded-xl bg-volt text-black font-display font-black text-sm flex items-center justify-center gap-2 hover:bg-volt/95 shadow-[0_4px_15px_rgba(0,255,102,0.2)] cursor-pointer"
                >
                  <span>Checkout Securely</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <div className="flex justify-center items-center gap-1.5 text-[9px] font-mono text-neutral-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-volt" />
                  <span>SECURE CRED TRANSACTION PROTOCOL</span>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
