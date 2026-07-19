import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Sparkles, AlertCircle, RefreshCw, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

interface AiChatWidgetProps {
  onOpenBooking: () => void;
}

export default function AiChatWidget({ onOpenBooking }: AiChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Namaste! 🙏 Welcome to GEEPY Home Assistant. I am powered by AI. Ask me anything, or tell me: \n\n• 'My AC is blowing warm air'\n• 'Book a plumber in Mumbai'\n• 'Need an electrician right now'",
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messageEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: inputText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          chatHistory: messages.map(m => ({ sender: m.sender, text: m.text }))
        }),
      });

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply || "I am here to assist you. Could you specify your city or what service you would like to book?",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: "bot",
        text: "I am experiencing a minor network issue. 🙏 However, you can instantly book any technician by clicking the 'Book Service' button on our menu! Or chat with us on WhatsApp at +91 9771804304.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3.5">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="bg-slate-900 text-white text-xs py-1.5 px-3 rounded-full shadow-lg border border-white/10 flex items-center gap-1.5 font-medium pointer-events-none"
            >
              <span className="w-2 h-2 rounded-full bg-[#00C853] animate-ping" />
              <span>GEEPY AI Online</span>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 scale-100 hover:scale-110 relative ${
            isOpen ? "bg-slate-800 rotate-90" : "bg-[#0F62FE] hover:bg-blue-600 animate-bounce"
          }`}
          id="floating-ai-chat"
          title="Chat with GEEPY AI"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          
          {/* Notification bubble */}
          {!isOpen && (
            <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-white dark:border-slate-950" />
          )}
        </button>
      </div>

      {/* Floating Chat Drawer Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-[360px] sm:w-[400px] h-[500px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800/80 overflow-hidden flex flex-col z-40"
          >
            {/* Window header */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 p-4 text-white flex justify-between items-center relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-[#0F62FE]/20 flex items-center justify-center border border-blue-500/30">
                  <Bot className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold font-display tracking-tight flex items-center gap-1.5">
                    GEEPY Assistant
                    <span className="text-[9px] font-mono font-bold bg-[#00C853]/20 text-[#00C853] px-1.5 py-0.5 rounded uppercase">AI Active</span>
                  </h4>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00C853]" />
                    Online • Responds Instantly
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-full transition-colors"
                id="close-ai-chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Warning header for offline fallback or status */}
            <div className="bg-blue-50 dark:bg-blue-950/20 px-4 py-2 border-b border-blue-100 dark:border-blue-900/40 text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 justify-between">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#FFB300] shrink-0" />
                <span>Book same-day plumbing, electrical & AC repair.</span>
              </span>
              <button
                onClick={onOpenBooking}
                className="text-[#0F62FE] dark:text-blue-400 font-bold hover:underline"
                type="button"
                id="ai-widget-fast-book"
              >
                Quick Book
              </button>
            </div>

            {/* Messages box */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 dark:bg-slate-950/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex items-start gap-2.5 max-w-[85%]`}>
                    {msg.sender === "bot" && (
                      <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200 dark:border-slate-700 mt-1">
                        <Bot className="w-3.5 h-3.5 text-[#0F62FE]" />
                      </div>
                    )}
                    
                    <div className="flex flex-col">
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                          msg.sender === "user"
                            ? "bg-[#0F62FE] text-white rounded-tr-none"
                            : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-700/50 rounded-tl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                      
                      <span className={`text-[9px] text-slate-400 mt-1 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    {msg.sender === "user" && (
                      <div className="w-6 h-6 rounded-full bg-[#0F62FE]/15 flex items-center justify-center shrink-0 border border-blue-500/20 mt-1">
                        <User className="w-3.5 h-3.5 text-[#0F62FE]" />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Bot typing loader state */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2.5 max-w-[85%]">
                    <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center border border-slate-200 dark:border-slate-700 animate-spin">
                      <RefreshCw className="w-3 h-3 text-[#0F62FE]" />
                    </div>
                    <div className="bg-white dark:bg-slate-800 text-slate-500 p-2.5 rounded-2xl text-[11px] rounded-tl-none shadow-sm flex items-center gap-1.5 border border-slate-100 dark:border-slate-700/50">
                      <span>Analyzing diagnostics with GEEPY AI...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messageEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-900 flex gap-2 items-center">
              <input
                type="text"
                placeholder="Type your household issue (e.g., tap leaking)..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isLoading}
                className="flex-1 bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-[#0F62FE] dark:focus:border-blue-500 focus:bg-white transition-all text-slate-800 dark:text-slate-200"
                id="ai-chat-input-field"
                required
              />
              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className="w-10 h-10 rounded-xl bg-[#0F62FE] hover:bg-blue-600 disabled:bg-slate-100 dark:disabled:bg-slate-800 text-white flex items-center justify-center shadow-md shrink-0 transition-all cursor-pointer"
                id="ai-chat-send-btn"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
