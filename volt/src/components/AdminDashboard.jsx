import React, { useState } from "react";
import { useMart } from "../context/MartContext.jsx";
import { 
  ShieldCheck, 
  TrendingUp, 
  Package, 
  Users, 
  Tag, 
  DollarSign, 
  RefreshCw, 
  Plus, 
  CheckCircle, 
  ArrowLeftRight,
  Sparkles
} from "lucide-react";
import { motion } from "motion/react";

export const AdminDashboard = () => {
  const {
    currentView,
    setView,
    products,
    setProducts,
    orders,
    cancelOrReturnOrder,
    addNotification,
    applyPromoCode
  } = useMart();

  const [activeTab, setActiveTab] = useState("analytics");
  const [stockEditId, setStockEditId] = useState(null);
  const [stockInputVal, setStockInputVal] = useState(0);

  // New Coupon code creation form states
  const [newCouponCode, setNewCouponCode] = useState("");
  const [newCouponVal, setNewCouponVal] = useState(15);
  const [activeCoupons, setActiveCoupons] = useState(["VOLTELITE", "CRED10", "BLINKIT"]);

  if (currentView !== "admin") return null;

  // Mock sales summaries
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0) + 482590; // mock starter base
  const salesCount = orders.length + 84;
  const outOfStockItems = products.filter(p => p.stock === 0).length;

  // Custom Chart Dataset: 7 Days of Revenue
  const weeklyRevenue = [45000, 68000, 52000, 89000, 71000, 110000, totalRevenue % 100000 + 40000];
  const chartLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const handleUpdateStock = (productId) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        addNotification("Inventory Updated", `${p.name} stock level set to ${stockInputVal}.`);
        return { ...p, stock: stockInputVal };
      }
      return p;
    }));
    setStockEditId(null);
  };

  const handleCreateCoupon = (e) => {
    e.preventDefault();
    if (!newCouponCode) return;
    const cleanCode = newCouponCode.trim().toUpperCase();
    if (!activeCoupons.includes(cleanCode)) {
      setActiveCoupons(prev => [...prev, cleanCode]);
      addNotification("Coupon Created", `Promo token ${cleanCode} has been initialized.`);
      setNewCouponCode("");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#070709] py-12 px-4 sm:px-6 lg:px-8 text-neutral-800 dark:text-neutral-200 transition-colors duration-300">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Title with return */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-black/[0.05] dark:border-white/[0.05] pb-6">
          <div className="space-y-1 text-left">
            <button
              onClick={() => setView("home")}
              className="text-neutral-400 hover:text-white flex items-center gap-1 text-[11px] font-mono mb-2 cursor-pointer"
            >
              <ChevronLeftIcon className="w-3.5 h-3.5" />
              <span>RETURN TO FRONTSTORE</span>
            </button>
            <h1 className="text-2xl md:text-3xl font-extrabold font-display text-neutral-900 dark:text-white flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-volt" />
              <span>VoltMart Elite Control Console</span>
            </h1>
            <p className="text-xs text-neutral-400">Secure backend administrator panel for ledger validation and catalog priority shifts.</p>
          </div>

          {/* Admin Tabs Toggle */}
          <div className="flex bg-neutral-100 dark:bg-white/[0.04] p-1.5 rounded-2xl border border-black/[0.05] dark:border-white/[0.04] self-start md:self-auto font-mono text-[10px] tracking-wider font-bold">
            {["analytics", "inventory", "orders", "coupons"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-4 rounded-xl uppercase transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-volt text-black"
                    : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Analytics Dashboard tab layout */}
        {activeTab === "analytics" && (
          <div className="space-y-8">
            
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.03] rounded-3xl p-5 text-left space-y-2">
                <div className="flex justify-between text-neutral-400 text-[10px] font-mono uppercase">
                  <span>Gross Settle Value</span>
                  <DollarSign className="w-4 h-4 text-volt" />
                </div>
                <p className="text-xl md:text-2xl font-black font-mono text-neutral-900 dark:text-white">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </p>
                <span className="text-[10px] font-mono text-volt bg-volt/10 px-1.5 py-0.5 rounded">+18.4% this week</span>
              </div>

              <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.03] rounded-3xl p-5 text-left space-y-2">
                <div className="flex justify-between text-neutral-400 text-[10px] font-mono uppercase">
                  <span>Conversions Blocked</span>
                  <TrendingUp className="w-4 h-4 text-volt" />
                </div>
                <p className="text-xl md:text-2xl font-black font-mono text-neutral-900 dark:text-white">
                  {salesCount}
                </p>
                <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 dark:bg-white/5 px-1.5 py-0.5 rounded">All members verified</span>
              </div>

              <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.03] rounded-3xl p-5 text-left space-y-2">
                <div className="flex justify-between text-neutral-400 text-[10px] font-mono uppercase">
                  <span>Catalog Depth</span>
                  <Package className="w-4 h-4 text-volt" />
                </div>
                <p className="text-xl md:text-2xl font-black font-mono text-neutral-900 dark:text-white">
                  {products.length} Items
                </p>
                <span className="text-[10px] font-mono text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded">{outOfStockItems} depleted stock</span>
              </div>

              <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.03] rounded-3xl p-5 text-left space-y-2">
                <div className="flex justify-between text-neutral-400 text-[10px] font-mono uppercase">
                  <span>Active Promo Tokens</span>
                  <Tag className="w-4 h-4 text-volt" />
                </div>
                <p className="text-xl md:text-2xl font-black font-mono text-neutral-900 dark:text-white">
                  {activeCoupons.length} Active
                </p>
                <span className="text-[10px] font-mono text-volt bg-volt/10 px-1.5 py-0.5 rounded font-bold">15% members cashback</span>
              </div>

            </div>

            {/* Glowing Custom SVG Area/Line Chart */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 md:p-8 space-y-4 text-left shadow-lg">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-volt" />
                    <span>Weekly Settlement Analytics</span>
                  </h3>
                  <p className="text-[11px] text-neutral-400 font-mono">GROSS CONVERSION PERFORMANCE TIMELINE</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-volt">₹{totalRevenue.toLocaleString("en-IN")} Total</span>
                </div>
              </div>

              {/* Handcrafted Glowing SVG Line Chart */}
              <div className="relative w-full h-64 mt-6">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 700 240">
                  <defs>
                    <linearGradient id="chartGlowGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00ff66" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#00ff66" stopOpacity="0.0" />
                    </linearGradient>
                    <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00ff66" />
                      <stop offset="100%" stopColor="#00e1ff" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Guideline Grids */}
                  <line x1="0" y1="40" x2="700" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="100" x2="700" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="160" x2="700" y2="160" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  <line x1="0" y1="220" x2="700" y2="220" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

                  {/* Area fill under the path curve */}
                  <path
                    d="M 10 220 C 110 180, 110 120, 210 150 C 310 170, 310 80, 410 100 C 510 120, 510 20, 610 40 C 640 50, 670 120, 690 140 L 690 220 Z"
                    fill="url(#chartGlowGradient)"
                  />

                  {/* Glowing Cubic Bezier Line Curve */}
                  <path
                    d="M 10 220 C 110 180, 110 120, 210 150 C 310 170, 310 80, 410 100 C 510 120, 510 20, 610 40 C 640 50, 670 120, 690 140"
                    fill="none"
                    stroke="url(#strokeGradient)"
                    strokeWidth="3"
                    className="drop-shadow-[0_0_8px_rgba(0,255,102,0.4)]"
                  />

                  {/* Dynamic interactive graph nodes */}
                  <circle cx="210" cy="150" r="5" fill="#00ff66" />
                  <circle cx="410" cy="100" r="5" fill="#00e1ff" />
                  <circle cx="610" cy="40" r="5" fill="#00ff66" className="animate-ping" />
                  <circle cx="610" cy="40" r="5" fill="#00ff66" />

                  {/* Labels alignment */}
                  <text x="10" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Mon</text>
                  <text x="110" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Tue</text>
                  <text x="210" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Wed</text>
                  <text x="310" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Thu</text>
                  <text x="410" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Fri</text>
                  <text x="510" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Sat</text>
                  <text x="610" y="238" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="monospace">Sun</text>
                </svg>
              </div>

              <div className="flex items-center gap-1.5 text-[9px] font-mono text-neutral-400">
                <Sparkles className="w-3.5 h-3.5 text-volt" />
                <span>DYNAMIC ANALYTIC LEDGER SYNCHRONIZED SECURELY VIA VOLTNODE AGENTS</span>
              </div>
            </div>

          </div>
        )}

        {/* Inventory depletion and manual stock corrector tab */}
        {activeTab === "inventory" && (
          <div className="bg-white dark:bg-[#0c0c0f] rounded-3xl border border-black/[0.04] dark:border-white/[0.04] p-6 shadow-lg text-left space-y-6">
            <div>
              <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white">Depot Stock Levels</h3>
              <p className="text-xs text-neutral-400">Validate real-time store availability and manually update product stock counts.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-black/[0.06] dark:border-white/[0.06] font-mono text-neutral-400 text-[10px] uppercase">
                    <th className="py-3 px-4">Artifact Name</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Brand</th>
                    <th className="py-3 px-4">Valuation</th>
                    <th className="py-3 px-4">Stock Status</th>
                    <th className="py-3 px-4 text-right">Adjustment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.04] dark:divide-white/[0.03]">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-neutral-50 dark:hover:bg-white/[0.01] transition-colors">
                      <td className="py-4 px-4 font-bold text-neutral-900 dark:text-white">{p.name}</td>
                      <td className="py-4 px-4 text-neutral-500">{p.category}</td>
                      <td className="py-4 px-4 font-mono">{p.brand}</td>
                      <td className="py-4 px-4 font-mono font-bold">₹{p.price.toLocaleString("en-IN")}</td>
                      <td className="py-4 px-4">
                        {p.stock === 0 ? (
                          <span className="bg-red-500/10 text-red-500 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">DEPLETED</span>
                        ) : p.stock <= 10 ? (
                          <span className="bg-orange-500/10 text-orange-500 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">CRITICAL ({p.stock})</span>
                        ) : (
                          <span className="bg-volt/10 text-volt font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">STABLE ({p.stock})</span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right">
                        {stockEditId === p.id ? (
                          <div className="flex gap-1 justify-end items-center">
                            <input
                              type="number"
                              className="w-16 p-1 bg-neutral-100 dark:bg-neutral-950 text-neutral-900 dark:text-white text-xs text-center border rounded font-mono"
                              value={stockInputVal}
                              onChange={(e) => setStockInputVal(Number(e.target.value))}
                            />
                            <button
                              onClick={() => handleUpdateStock(p.id)}
                              className="px-2.5 py-1 text-[10px] font-mono bg-volt text-black rounded font-black uppercase cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setStockEditId(p.id);
                              setStockInputVal(p.stock);
                            }}
                            className="px-2.5 py-1 text-[10px] font-mono border border-black/10 dark:border-white/10 rounded-lg hover:border-volt/50 hover:text-volt transition-colors cursor-pointer"
                          >
                            Update
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Coupons token configuration tab */}
        {activeTab === "coupons" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            
            {/* Create Coupon form */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white">Create Promo Token</h3>
                <p className="text-xs text-neutral-400">Inject custom coupon records into the site wide checkout parser.</p>
              </div>

              <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-neutral-400 uppercase">COUPON STRING TOKEN</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. VOLTNEW"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                    className="w-full p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-white outline-none border border-transparent focus:border-volt/30"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-[10px] text-neutral-400 uppercase">PERCENT REDUCTION (15% Default)</label>
                  <input
                    type="number"
                    max="100"
                    placeholder="15"
                    value={newCouponVal}
                    onChange={(e) => setNewCouponVal(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-white outline-none border border-transparent focus:border-volt/30"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-volt text-black font-display font-black text-xs uppercase cursor-pointer"
                >
                  Provision Promo Code
                </button>
              </form>
            </div>

            {/* Existing Active Coupons list */}
            <div className="bg-white dark:bg-[#0c0c0f] border border-black/[0.04] dark:border-white/[0.04] rounded-3xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white">Active Promo Registries</h3>
                  <p className="text-xs text-neutral-400 font-medium">Currently active member credit tokens.</p>
                </div>

                <div className="space-y-2.5">
                  {activeCoupons.map((code, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between items-center bg-neutral-50 dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.03] p-3.5 rounded-2xl"
                    >
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-volt" />
                        <span className="font-mono font-bold text-neutral-800 dark:text-white">{code}</span>
                      </div>
                      <span className="text-[10px] font-mono text-volt bg-volt/10 px-2 py-0.5 rounded uppercase font-bold">
                        15% INSTANT CASHBACK
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-[9px] font-mono text-neutral-400 pt-4 border-t border-black/[0.04] dark:border-white/[0.04]">
                COUPONS ARE PARSED SECURELY ON CUSTOMER ACQUISITION TERMINAL HANDSHAKES.
              </div>
            </div>

          </div>
        )}

        {/* Orders list and simulation pipeline tab */}
        {activeTab === "orders" && (
          <div className="bg-white dark:bg-[#0c0c0f] rounded-3xl border border-black/[0.04] dark:border-white/[0.04] p-6 shadow-lg text-left space-y-6">
            <div>
              <h3 className="text-base font-bold font-display text-neutral-900 dark:text-white">Active Order Pipelines</h3>
              <p className="text-xs text-neutral-400">Modify delivery tracking states for customer dispatches instantly.</p>
            </div>

            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-5 rounded-2xl bg-neutral-50 dark:bg-white/[0.02] border border-black/[0.04] dark:border-white/[0.04] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs font-mono"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-volt font-black text-sm">{order.id}</span>
                        <span className="text-neutral-400">|</span>
                        <span className="text-neutral-500">{order.date}</span>
                      </div>
                      <p className="text-[11px] text-neutral-400">
                        Recipient: <strong>{order.address.name}</strong> • Outlay: <strong className="text-neutral-900 dark:text-white">₹{order.total.toLocaleString("en-IN")}</strong>
                      </p>
                      <p className="text-[11px] text-neutral-400 leading-normal">
                        Settled via: {order.paymentMethod}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-end">
                      {order.status !== "Returned" ? (
                        <>
                          <div className="bg-volt/10 border border-volt/20 text-volt px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>{order.status}</span>
                          </div>

                          <button
                            onClick={() => cancelOrReturnOrder(order.id, "return")}
                            className="px-3 py-1.5 rounded-lg border border-red-500/30 hover:bg-red-500/10 text-red-500 transition-all text-[11px] cursor-pointer"
                          >
                            Revoke & Refund
                          </button>
                        </>
                      ) : (
                        <span className="bg-red-500/15 text-red-400 px-3 py-1.5 rounded-lg border border-red-500/20 font-bold">
                          REVOKED / REFUNDED
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-neutral-400 space-y-2">
                <p>No dispatches currently active in the billing registries.</p>
                <p className="text-[10px]">Active client checkout transactions generate entries here.</p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

// Simple Chevron Helper to keep file imports lean
const ChevronLeftIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={props.className}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
