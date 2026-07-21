import React, { useState, useRef, useEffect } from "react";
import { useMart } from "../context/MartContext.jsx";
import { 
  Sparkles, 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Zap, 
  Tv, 
  Smartphone,
  CheckCircle,
  HelpCircle,
  Plus
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const AIChatbot = () => {
  const {
    isChatOpen,
    setChatOpen,
    chatMessages,
    sendMessageToBot,
    isChatLoading,
    setView,
    addToCart
  } = useMart();

  const [inputMsg, setInputMsg] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || isChatLoading) return;
    const msg = inputMsg;
    setInputMsg("");
    await sendMessageToBot(msg);
  };

  const handlePromptClick = async (prompt) => {
    if (isChatLoading) return;
    await sendMessageToBot(prompt);
  };

  const quickPrompts = [
    { text: "Suggest a luxury watch", icon: Tv },
    { text: "Suggest a premium phone", icon: Smartphone },
    { text: "Are there any discounts?", icon: Zap },
    { text: "Suggest high-organic coffee", icon: HelpCircle }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Chat Trigger button */}
      <AnimatePresence>
        {!isChatOpen && (
          <motion.button
            id="chat-trigger-bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setChatOpen(true)}
            className="w-14 h-14 rounded-full bg-black text-white dark:bg-volt dark:text-black flex items-center justify-center shadow-2xl hover:scale-105 transition-all cursor-pointer relative group"
          >
            <MessageSquare className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white dark:border-black animate-pulse"></span>
            
            {/* Hover Tooltip */}
            <span className="absolute right-16 bg-black text-white text-[10px] font-mono tracking-wider font-bold py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap uppercase">
              Volt AI Concierge
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            id="chat-panel-container"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: "spring", damping: 25 }}
            className="w-96 max-w-[calc(100vw-2rem)] h-[540px] rounded-3xl overflow-hidden glass-card-dark border border-white/[0.08] shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/[0.06] flex justify-between items-center bg-[#070709]/90">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-volt flex items-center justify-center shadow-[0_0_10px_rgba(0,255,102,0.4)]">
                  <Sparkles className="w-4 h-4 text-black" />
                </div>
                <div className="text-left">
                  <h3 className="text-xs font-bold font-display text-white">Volt AI Concierge</h3>
                  <p className="text-[9px] font-mono text-volt tracking-widest uppercase">ONLINE CORE MATRIX</p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-lg bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs select-text">
              {chatMessages.map((msg) => (
                <div key={msg.id} className={`flex gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  
                  {/* Sender Avatar */}
                  <div className={`w-6.5 h-6.5 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.sender === "user" ? "bg-volt text-black" : "bg-neutral-800 text-neutral-300"
                  }`}>
                    {msg.sender === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>

                  {/* Message Bubble */}
                  <div className="max-w-[75%] space-y-2 text-left">
                    <div className={`p-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                      msg.sender === "user" 
                        ? "bg-volt/10 text-neutral-100 border border-volt/20" 
                        : "bg-white/5 text-neutral-200 border border-white/[0.04]"
                    }`}>
                      {msg.text}
                    </div>

                    {/* Inline matched interactive product suggestions! */}
                    {msg.products && msg.products.length > 0 && (
                      <div className="space-y-2 mt-2">
                        <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest">MENTIONED PRODUCTS</div>
                        <div className="grid grid-cols-1 gap-2">
                          {msg.products.map(p => (
                            <div 
                              key={p.id}
                              className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/[0.04] hover:border-volt/30 transition-colors"
                            >
                              <img src={p.image} alt="" className="w-10 h-10 object-cover rounded-lg bg-neutral-900" />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-[11px] font-bold text-white truncate">{p.name}</h4>
                                <span className="text-[10px] text-volt font-mono">₹{p.price.toLocaleString("en-IN")}</span>
                              </div>
                              <button
                                onClick={() => setView("product", p.id)}
                                className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase bg-volt text-black rounded hover:bg-volt/90 shrink-0"
                              >
                                View
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <span className="text-[8px] font-mono text-neutral-500 block">{msg.timestamp}</span>
                  </div>

                </div>
              ))}

              {/* Bot thinking indicator */}
              {isChatLoading && (
                <div className="flex gap-2.5">
                  <div className="w-6.5 h-6.5 rounded-lg bg-neutral-800 text-neutral-300 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white/5 border border-white/[0.04] p-3 rounded-2xl flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-volt rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-volt rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-volt rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Footer with prompts and text input */}
            <div className="p-3 bg-[#070709]/80 border-t border-white/[0.06] space-y-3">
              
              {/* Quick Prompt Options (only shown if not loading) */}
              {!isChatLoading && chatMessages.length < 5 && (
                <div className="flex gap-1.5 overflow-x-auto pb-1.5">
                  {quickPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePromptClick(p.text)}
                      className="px-2.5 py-1 text-[10px] font-sans font-medium rounded-lg bg-white/5 border border-white/[0.04] hover:border-volt/30 text-neutral-300 hover:text-volt whitespace-nowrap flex items-center gap-1 shrink-0 transition-colors"
                    >
                      <p.icon className="w-3 h-3 text-volt" />
                      <span>{p.text}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Input Form */}
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  id="chat-input-field"
                  type="text"
                  placeholder="Ask about iPhone, Nike sneakers, coupons..."
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  disabled={isChatLoading}
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/[0.05] focus:border-volt/30 focus:bg-white/10 text-xs text-white outline-none placeholder:text-neutral-500 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isChatLoading || !inputMsg.trim()}
                  className="p-2.5 rounded-xl bg-volt text-black hover:bg-volt/90 flex items-center justify-center transition-all disabled:opacity-45"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
