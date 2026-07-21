import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS } from "../data/products.js";

const MartContext = createContext(undefined);

export const MartProvider = ({ children }) => {
  const [currentView, setCurrentView] = useState("home");
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  const [products, setProducts] = useState(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true); // default premium dark theme
  const [activeLocation, setActiveLocation] = useState("Mumbai, MH");
  const [activeLanguage, setActiveLanguage] = useState("EN");

  // Cart and Wishlist
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [promoCode, setPromoCode] = useState(null);
  const [isCartOpen, setCartOpen] = useState(false);

  // Quick View
  const [quickViewProductId, setQuickViewProductId] = useState(null);

  // User
  const [currentUser, setCurrentUser] = useState({
    name: "Aarav Sharma",
    email: "aarav.sharma@cred.club",
    phone: "+91 98765 43210"
  });

  const [addresses, setAddresses] = useState([
    {
      id: "addr-1",
      name: "Aarav Sharma",
      phone: "+91 98765 43210",
      pincode: "400013",
      addressLine: "Flat 2402, High-Rise Residency, Lower Parel",
      city: "Mumbai",
      state: "Maharashtra",
      isDefault: true
    }
  ]);

  const [orders, setOrders] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [compareList, setCompareList] = useState([]);

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: "notif-1",
      title: "Welcome to VoltMart Elite",
      message: "Experience Indian retail redefined. Get flat 15% off on your first credit card purchase with code VOLTELITE.",
      date: "Just now",
      read: false
    }
  ]);

  // Chatbot
  const [chatMessages, setChatMessages] = useState([
    {
      id: "msg-welcome",
      sender: "bot",
      text: "Namaste! I am your VoltMart AI Assistant. Inspired by the meticulous style of Apple and the intelligence of Nothing. What luxury gadget or lifestyle upgrade are we searching for today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      products: PRODUCTS.slice(0, 3)
    }
  ]);
  const [isChatOpen, setChatOpen] = useState(false);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Set visual class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  const setView = (view, productId = null, category = null, brand = null) => {
    setCurrentView(view);
    if (productId) {
      setSelectedProductId(productId);
      addToRecentlyViewed(productId);
    }
    if (category !== undefined) setSelectedCategory(category);
    if (brand !== undefined) setSelectedBrand(brand);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleDarkMode = () => setIsDarkMode(prev => !prev);

  // Cart operations
  const addToCart = (product, quantity, variant) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.selectedVariant === variant
      );
      if (existingIdx > -1) {
        const newCart = [...prev];
        newCart[existingIdx].quantity += quantity;
        return newCart;
      }
      return [...prev, { product, quantity, selectedVariant: variant }];
    });
    addNotification(
      "Cart Updated",
      `${product.name} (${variant}) added to your VoltMart cart.`
    );
  };

  const removeFromCart = (productId, variant) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.selectedVariant === variant)));
  };

  const updateCartQuantity = (productId, variant, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedVariant === variant) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const applyPromoCode = (code) => {
    const uppercaseCode = code.toUpperCase();
    if (["VOLTELITE", "CRED10", "VOLTFAST", "BLINKIT"].includes(uppercaseCode)) {
      setPromoCode(uppercaseCode);
      addNotification("Promo Applied", `Success! Promo code ${uppercaseCode} is active.`);
      return true;
    }
    return false;
  };

  // Wishlist
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const isPresent = prev.includes(productId);
      const prod = products.find(p => p.id === productId);
      if (isPresent) {
        addNotification("Wishlist Update", `${prod?.name || "Product"} removed from your wishlist.`);
        return prev.filter(id => id !== productId);
      } else {
        addNotification("Wishlist Update", `${prod?.name || "Product"} saved to your wishlist.`);
        return [...prev, productId];
      }
    });
  };

  // User details
  const updateUser = (info) => {
    setCurrentUser(info);
    addNotification("Account Saved", "Your VoltMart premium profile has been updated.");
  };

  const addAddress = (addr) => {
    setAddresses(prev => {
      if (addr.isDefault) {
        return prev.map(a => ({ ...a, isDefault: false })).concat(addr);
      }
      return [...prev, addr];
    });
    addNotification("Address Added", `Billing details for "${addr.name}" saved.`);
  };

  const deleteAddress = (id) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  // Orders
  const placeOrder = (address, paymentMethod, appliedPromoCode) => {
    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = appliedPromoCode ? Math.round(subtotal * 0.15) : 0;
    const deliveryCharge = subtotal > 1000 ? 0 : 99;
    const total = subtotal - discount + deliveryCharge;

    const newOrder = {
      id: `VOLT-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      subtotal,
      discount,
      deliveryCharge,
      total,
      status: "Ordered",
      date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
      address,
      paymentMethod,
      timeline: [
        { title: "Ordered", desc: "Order details verified, transaction confirmed", date: "Today", done: true, current: true },
        { title: "Shipped", desc: "Dispatched from Mumbai hub via VoltExpress Priority", date: "Pending", done: false, current: false },
        { title: "Out for Delivery", desc: "Nearing location with courier", date: "Pending", done: false, current: false },
        { title: "Delivered", desc: "Signature match, items handed over", date: "Pending", done: false, current: false }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    addNotification("Order Confirmed", `Transaction ${newOrder.id} successfully generated! Tracking is active.`);
    return newOrder;
  };

  const cancelOrReturnOrder = (orderId, action) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updatedStatus = "Returned";
        const newTimeline = [...order.timeline];
        newTimeline.push({
          title: action === "cancel" ? "Order Cancelled" : "Refund Processed",
          desc: action === "cancel" ? "Order revoked by client" : "Items scheduled for collection & instant bank credit initiated",
          date: "Today",
          done: true,
          current: true
        });
        return {
          ...order,
          status: updatedStatus,
          timeline: newTimeline
        };
      }
      return order;
    }));
    addNotification("Status Changed", `Order ${orderId} refund & recall sequence initialized successfully.`);
  };

  // Analytics & comparisons
  const addToRecentlyViewed = (productId) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 6);
    });
  };

  const toggleCompare = (productId) => {
    setCompareList(prev => {
      const isPresent = prev.includes(productId);
      if (isPresent) {
        return prev.filter(id => id !== productId);
      }
      if (prev.length >= 3) {
        addNotification("Limit Reached", "You can compare a maximum of 3 lifestyle gadgets at a time.");
        return prev;
      }
      return [...prev, productId];
    });
  };

  // Notifications
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addNotification = (title, message) => {
    const uniqueId = `notif-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const newNotif = {
      id: uniqueId,
      title,
      message,
      description: message,
      date: "Just now",
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== uniqueId));
    }, 4000);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // AI Chatbot integrating with server-side endpoint
  const sendMessageToBot = async (text) => {
    if (!text.trim()) return;

    const userMsgId = `user-${Date.now()}`;
    const userMsg = {
      id: userMsgId,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: chatMessages.map(m => ({ role: m.sender === "user" ? "user" : "model", text: m.text }))
        }),
      });

      if (!response.ok) {
        throw new Error("Chat service offline");
      }

      const data = await response.json();
      
      // Match any items mentioned in the response to show interactive cards in chat
      const matchingProducts = [];
      const lowerReply = data.reply.toLowerCase();
      products.forEach(p => {
        if (lowerReply.includes(p.name.toLowerCase()) || 
            lowerReply.includes(p.brand.toLowerCase()) ||
            p.category.toLowerCase().split(' ').some(word => word.length > 3 && lowerReply.includes(word))) {
          if (!matchingProducts.some(mp => mp.id === p.id)) {
            matchingProducts.push(p);
          }
        }
      });

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        products: matchingProducts.length > 0 ? matchingProducts.slice(0, 3) : undefined
      };

      setChatMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("AI Chatbot Error:", error);
      
      // Intelligent fallback in case server setup or key is missing
      const lowerText = text.toLowerCase();
      let fallbackText = "I apologize, my live quantum matrix is temporarily calibrating. Let me assist you from local memory. ";
      let recommended = [];

      if (lowerText.includes("phone") || lowerText.includes("mobile") || lowerText.includes("iphone") || lowerText.includes("nothing")) {
        fallbackText += "For ultimate street precision and titanium aesthetics, I highly recommend checking out the iPhone 15 Pro Max or the Nothing Phone (2) with its bespoke Glyph ambient lights.";
        recommended = products.filter(p => p.category === "Mobiles & Tablets");
      } else if (lowerText.includes("watch") || lowerText.includes("earbud") || lowerText.includes("sound") || lowerText.includes("music") || lowerText.includes("headphone")) {
        fallbackText += "Audio quality is of paramount importance. The Sony WH-1000XM5 offers gold-standard ANC, and our custom VoltWatch X delivers premium hand-milled titanium craftsmanship.";
        recommended = products.filter(p => p.category === "Electronics");
      } else if (lowerText.includes("coffee") || lowerText.includes("snack") || lowerText.includes("essential")) {
        fallbackText += "Fuel your routine. Try Blue Tokai's freshly roasted single-estate Chikmagalur beans, curated for VoltMart Elite members.";
        recommended = products.filter(p => p.category === "Daily Essentials");
      } else if (lowerText.includes("deal") || lowerText.includes("offer") || lowerText.includes("discount") || lowerText.includes("coupon")) {
        fallbackText += "The ultimate deal is code VOLTELITE which grants 15% instant reduction on checkout! Additionally, UPI purchases unlock free shipping and custom discounts.";
        recommended = products.filter(p => p.trending);
      } else {
        fallbackText += "VoltMart features custom-curated titanium tech, audiophile sound interfaces, single-estate Arabica, and streetwear accessories. Tell me, do you prioritize pure performance, futuristic design, or high organic lifestyle?";
        recommended = products.slice(0, 3);
      }

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        products: recommended
      };
      setChatMessages(prev => [...prev, botMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <MartContext.Provider
      value={{
        currentView,
        selectedProductId,
        selectedCategory,
        selectedBrand,
        setView,
        products,
        setProducts,
        searchQuery,
        setSearchQuery,
        isDarkMode,
        toggleDarkMode,
        activeLocation,
        setActiveLocation,
        activeLanguage,
        setActiveLanguage,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        promoCode,
        applyPromoCode,
        isCartOpen,
        setCartOpen,
        wishlist,
        toggleWishlist,
        currentUser,
        updateUser,
        addresses,
        addAddress,
        deleteAddress,
        orders,
        placeOrder,
        cancelOrReturnOrder,
        recentlyViewed,
        addToRecentlyViewed,
        compareList,
        toggleCompare,
        notifications,
        addNotification,
        removeNotification,
        markNotificationsAsRead,
        chatMessages,
        isChatOpen,
        setChatOpen,
        sendMessageToBot,
        isChatLoading,
        quickViewProductId,
        setQuickViewProductId
      }}
    >
      {children}
    </MartContext.Provider>
  );
};

export const useMart = () => {
  const context = useContext(MartContext);
  if (!context) {
    throw new Error("useMart must be used within a MartProvider");
  }
  return context;
};
