import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Sparkles, Wrench, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onOpenBooking: () => void;
  onOpenBecomeTechnician: () => void;
}

export default function Header({ onOpenBooking, onOpenBecomeTechnician }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Load and apply dark mode setting
  useEffect(() => {
    const savedTheme = localStorage.getItem("geepy_theme") || "light";
    const dark = savedTheme === "dark";
    setIsDarkMode(dark);
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDarkMode;
    setIsDarkMode(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("geepy_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("geepy_theme", "light");
    }
  };

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header 
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/90 dark:bg-slate-900/95 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-800 py-3" 
          : "bg-white/50 dark:bg-slate-950/30 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick("hero")}
          className="flex items-center gap-2 cursor-pointer group"
          id="header-brand-logo"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#0F62FE] flex items-center justify-center text-white shadow-md shadow-blue-500/10 group-hover:bg-blue-600 transition-colors">
            <Wrench className="w-5.5 h-5.5 rotate-45 group-hover:rotate-90 transition-transform duration-300" />
          </div>
          <div>
            <span className="text-2xl font-extrabold font-display tracking-tight text-[#0F62FE] dark:text-blue-400 flex items-center gap-1">
              GEEPY
              <span className="text-[9px] font-mono font-bold bg-[#FFB300]/15 text-[#FFB300] px-1.5 py-0.5 rounded uppercase tracking-wider">
                PRO
              </span>
            </span>
            <p className="text-[9px] text-slate-500 dark:text-slate-400 font-medium tracking-tight -mt-1 leading-none">
              Most Trusted Home Services
            </p>
          </div>
        </div>

        {/* Desktop Navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300">
          <button onClick={() => handleNavClick("hero")} className="hover:text-[#0F62FE] dark:hover:text-blue-400 transition-colors">Home</button>
          <button onClick={() => handleNavClick("services")} className="hover:text-[#0F62FE] dark:hover:text-blue-400 transition-colors">Services</button>
          <button onClick={onOpenBecomeTechnician} className="hover:text-[#00C853] transition-colors flex items-center gap-1 text-[#00C853] bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full text-xs">
            Become Partner
          </button>
          <button onClick={() => handleNavClick("pricing")} className="hover:text-[#0F62FE] dark:hover:text-blue-400 transition-colors">Pricing</button>
          <button onClick={() => handleNavClick("why-choose-us")} className="hover:text-[#0F62FE] dark:hover:text-blue-400 transition-colors">About</button>
          <button onClick={() => handleNavClick("blogs")} className="hover:text-[#0F62FE] dark:hover:text-blue-400 transition-colors">Blog</button>
          <button onClick={() => handleNavClick("faqs")} className="hover:text-[#0F62FE] dark:hover:text-blue-400 transition-colors">FAQs</button>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          {/* Light/Dark mode switcher */}
          <button
            onClick={toggleTheme}
            className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 hover:bg-slate-100 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-all cursor-pointer"
            id="theme-toggle-btn"
            title="Switch Visual Theme"
          >
            {isDarkMode ? <Sun className="w-4.5 h-4.5 text-[#FFB300]" /> : <Moon className="w-4.5 h-4.5 text-slate-600" />}
          </button>

          {/* Book Service Action Button */}
          <button
            onClick={onOpenBooking}
            className="hidden sm:flex bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-xl text-sm shadow-md hover:shadow-lg transition-all duration-200 items-center gap-1.5 cursor-pointer"
            id="header-book-service"
          >
            <Sparkles className="w-4 h-4 text-[#FFB300]" />
            <span>Book Service</span>
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center border border-slate-100 dark:border-slate-700"
            id="mobile-menu-trigger"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile pull-down drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3.5 flex flex-col text-sm font-bold text-slate-700 dark:text-slate-300">
              <button 
                onClick={() => handleNavClick("hero")} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 hover:text-[#0F62FE]"
              >
                Home
              </button>
              <button 
                onClick={() => handleNavClick("services")} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 hover:text-[#0F62FE]"
              >
                Services
              </button>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBecomeTechnician();
                }} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 text-[#00C853] flex items-center justify-between"
              >
                <span>Become Technician Partner</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => handleNavClick("pricing")} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 hover:text-[#0F62FE]"
              >
                Pricing & Estimator
              </button>
              <button 
                onClick={() => handleNavClick("why-choose-us")} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 hover:text-[#0F62FE]"
              >
                About Us
              </button>
              <button 
                onClick={() => handleNavClick("blogs")} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 hover:text-[#0F62FE]"
              >
                Expert Blogs
              </button>
              <button 
                onClick={() => handleNavClick("faqs")} 
                className="text-left py-2 border-b border-slate-50 dark:border-slate-800/50 hover:text-[#0F62FE]"
              >
                FAQs Help Center
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-xl text-center shadow-md flex items-center justify-center gap-1.5"
                id="mobile-book-service-btn"
              >
                <Sparkles className="w-4 h-4 text-[#FFB300]" />
                <span>Book Service Doorstep</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
