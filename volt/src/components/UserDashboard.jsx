import React from "react";
import { useMart } from "../context/MartContext.jsx";
import { 
  MapPin, 
  Heart, 
  Package, 
  Eye, 
  Trash2,
  CheckCircle
} from "lucide-react";

export const UserDashboard = () => {
  const {
    currentView,
    setView,
    currentUser,
    wishlist,
    products,
    orders,
    cancelOrReturnOrder,
    recentlyViewed,
    addresses,
    deleteAddress,
    toggleWishlist
  } = useMart();

  if (currentView !== "account") return null;

  // Filter corresponding products
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));
  const recentlyViewedProducts = products.filter(p => recentlyViewed.includes(p.id));

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#070709] py-12 px-4 sm:px-6 lg:px-8 text-neutral-800 dark:text-neutral-200 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Profile Card Header (CRED / Apple style luxury panel) */}
        <div className="rounded-3xl bg-neutral-900 text-white dark:bg-[#0c0c0f] border border-white/[0.04] p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-2xl relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute right-0 top-0 w-48 h-48 rounded-full bg-volt/10 blur-[60px] pointer-events-none"></div>

          <div className="flex items-center gap-5 relative z-10 text-left">
            <div className="w-16 h-16 rounded-2xl bg-volt flex items-center justify-center text-black font-display font-extrabold text-2xl shadow-[0_0_20px_rgba(0,255,102,0.3)]">
              {currentUser.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl md:text-2xl font-bold font-display tracking-tight text-white">{currentUser.name}</h1>
                <span className="text-[9px] font-mono font-black bg-volt/15 text-volt px-1.5 py-0.5 rounded uppercase">ELITE MEMBER</span>
              </div>
              <p className="text-xs text-neutral-400 font-mono">{currentUser.email} • {currentUser.phone}</p>
            </div>
          </div>

          <div className="flex gap-3 relative z-10 font-mono text-[10px] tracking-wider uppercase">
            <button
              onClick={() => setView("compare")}
              className="px-4 py-2.5 rounded-xl border border-white/10 hover:border-volt/30 text-neutral-300 hover:text-volt transition-all cursor-pointer"
            >
              Gadget Comparison
            </button>
            <button
              onClick={() => setView("home")}
              className="px-4 py-2.5 rounded-xl bg-volt text-black font-bold shadow-md hover:bg-volt/90 transition-all cursor-pointer"
            >
              Resume Shopping
            </button>
          </div>
        </div>

        {/* Dashboard Sections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Dispatches Timeline Tracking & Addresses */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Dispatches TIMELINE tracking */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 shadow-lg space-y-6">
              <div>
                <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white flex items-center gap-1.5">
                  <Package className="w-5 h-5 text-volt" />
                  <span>Active Dispatches Tracking</span>
                </h3>
                <p className="text-xs text-neutral-400">Dynamic tracking timeline for VoltExpress Priority shipments.</p>
              </div>

              {orders.length > 0 ? (
                <div className="space-y-8">
                  {orders.map((order) => {
                    const isActiveDispatch = order.status !== "Returned";
                    return (
                      <div key={order.id} className="border-b border-black/[0.04] dark:border-white/[0.03] pb-6 last:border-b-0 last:pb-0 space-y-5">
                        
                        {/* Order info summary line */}
                        <div className="flex justify-between items-center bg-neutral-50 dark:bg-white/[0.02] border border-black/[0.03] dark:border-white/[0.03] p-3.5 rounded-2xl">
                          <div className="space-y-1">
                            <p className="text-xs font-mono text-neutral-800 dark:text-neutral-200">
                              Pipeline: <strong className="text-volt">{order.id}</strong>
                            </p>
                            <p className="text-[10px] text-neutral-400">{order.date} • Settled Sum: ₹{order.total.toLocaleString("en-IN")}</p>
                          </div>
                          
                          {isActiveDispatch && (
                            <button
                              onClick={() => cancelOrReturnOrder(order.id, "cancel")}
                              className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-500 font-mono text-[10px] hover:bg-red-500/10 transition-all cursor-pointer"
                            >
                              Recall Order
                            </button>
                          )}
                        </div>

                        {/* Timeline timeline checkpoints */}
                        {isActiveDispatch ? (
                          <div className="relative pl-6 border-l-2 border-neutral-100 dark:border-white/[0.05] ml-3.5 space-y-6 text-xs text-left">
                            {order.timeline.map((step, sIdx) => {
                              const stepsInOrder = ["Ordered", "Shipped", "Out for Delivery", "Delivered"];
                              const currentStatusIdx = stepsInOrder.indexOf(order.status);
                              const stepIdx = stepsInOrder.indexOf(step.title);
                              
                              const isCompleted = stepIdx <= currentStatusIdx;
                              const isCurrent = stepIdx === currentStatusIdx;

                              return (
                                <div key={sIdx} className="relative">
                                  {/* Milestone node dot */}
                                  <div className={`absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center transition-all ${
                                    isCompleted 
                                      ? "bg-volt border-volt shadow-[0_0_8px_#00ff66]" 
                                      : "bg-neutral-100 dark:bg-neutral-900 border-neutral-300 dark:border-neutral-800"
                                  }`}>
                                    {isCompleted && <CheckCircle className="w-3.5 h-3.5 text-black fill-volt font-black" />}
                                  </div>

                                  <div className="space-y-0.5">
                                    <h4 className={`font-bold ${isCompleted ? "text-neutral-900 dark:text-white" : "text-neutral-400"}`}>
                                      {step.title} {isCurrent && <span className="text-[9px] font-mono font-bold bg-volt/10 text-volt px-1.5 py-0.5 rounded ml-1.5">ACTIVE DISPATCH</span>}
                                    </h4>
                                    <p className="text-[11px] text-neutral-400 leading-relaxed">{step.desc}</p>
                                    {isCompleted && <span className="text-[9px] font-mono text-volt mt-1 block">{step.date}</span>}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-center text-red-500 font-mono text-xs">
                            Recall process authorized. Refund credit initiated to source settlement ledger.
                          </div>
                        )}

                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-neutral-400 space-y-2">
                  <p>No active dispatches found in your member history.</p>
                  <p className="text-[10px]">Your checkout transactions generate priorities here instantly.</p>
                </div>
              )}
            </div>

            {/* Saved Delivery Addresses registry */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 shadow-lg space-y-6">
              <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white flex items-center gap-1.5">
                <MapPin className="w-5 h-5 text-volt" />
                <span>Saved Delivery Handshakes</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div 
                    key={addr.id}
                    className="p-4 rounded-2xl border border-black/[0.05] dark:border-white/[0.04] bg-neutral-50/50 dark:bg-white/[0.01] flex flex-col justify-between h-40 relative group text-left"
                  >
                    <div className="space-y-1">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xs font-bold text-neutral-800 dark:text-white">{addr.name}</h4>
                        {addr.isDefault && (
                          <span className="text-[8px] font-mono bg-volt/10 text-volt px-1.5 py-0.5 rounded font-black">DEFAULT</span>
                        )}
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-snug">{addr.addressLine}</p>
                      <p className="text-[10px] text-neutral-400">{addr.city}, {addr.state} - <strong className="font-mono">{addr.pincode}</strong></p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-black/[0.03] dark:border-white/[0.03]">
                      <span className="text-[10px] font-mono text-neutral-400">Cell: {addr.phone}</span>
                      {!addr.isDefault && (
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="p-1 text-neutral-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Curated Wishlist & Recently Viewed */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Wishlist loved selection */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 shadow-lg space-y-6">
              <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white flex items-center gap-1.5">
                <Heart className="w-5 h-5 text-volt fill-volt" />
                <span>Saved Wishlist Favorites</span>
              </h3>

              {wishlistedProducts.length > 0 ? (
                <div className="space-y-3.5">
                  {wishlistedProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setView("product", p.id)}
                      className="flex items-center gap-3 p-2.5 rounded-2xl bg-neutral-50 dark:bg-white/[0.01] hover:bg-neutral-100 dark:hover:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.03] cursor-pointer group text-left"
                    >
                      <img src={p.image} alt="" className="w-12 h-12 object-cover rounded-xl bg-white dark:bg-neutral-950" />
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-neutral-800 dark:text-white truncate group-hover:text-volt">{p.name}</h4>
                        <span className="text-xs font-mono font-bold text-volt">₹{p.price.toLocaleString("en-IN")}</span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWishlist(p.id);
                        }}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-neutral-400 space-y-2">
                  <p>Your wishlist is currently clear.</p>
                  <p className="text-[10px]">Toggling heart icons saves entries here.</p>
                </div>
              )}
            </div>

            {/* Recently Viewed Carousel listing */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 shadow-lg space-y-6">
              <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white flex items-center gap-1.5">
                <Eye className="w-5 h-5 text-volt" />
                <span>Recently Viewed Artifacts</span>
              </h3>

              {recentlyViewedProducts.length > 0 ? (
                <div className="grid grid-cols-3 gap-3">
                  {recentlyViewedProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setView("product", p.id)}
                      className="text-center space-y-1 cursor-pointer group shrink-0"
                    >
                      <div className="aspect-square w-full rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-950 border border-black/[0.04] dark:border-white/[0.04]">
                        <img src={p.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <h4 className="text-[10px] font-bold text-neutral-800 dark:text-neutral-300 truncate text-left">{p.name}</h4>
                      <p className="text-[9px] font-mono text-volt text-left">₹{p.price.toLocaleString("en-IN")}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-neutral-400">
                  <p className="text-[10px]">Products you inspect will be tracked here.</p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
