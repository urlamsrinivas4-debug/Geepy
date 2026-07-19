import React, { useState, useEffect } from "react";
import { Search, MapPin, Sparkles, Star, Users, Briefcase, HelpCircle, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { INDIAN_CITIES } from "../data";

interface HeroProps {
  onOpenBooking: (prefillOptions?: any) => void;
  onOpenBecomeTechnician: () => void;
}

export default function Hero({ onOpenBooking, onOpenBecomeTechnician }: HeroProps) {
  const [selectedCity, setSelectedCity] = useState("Bengaluru");
  const [searchCategory, setSearchCategory] = useState("ac");

  // Animated counters state
  const [customersCount, setCustomersCount] = useState(0);
  const [techniciansCount, setTechniciansCount] = useState(0);
  const [ratingCount, setRatingCount] = useState(0.0);
  const [supportState, setSupportState] = useState("24×7");

  useEffect(() => {
    // Elegant frame counter animation on mount
    let start = 0;
    const duration = 2000; // 2 seconds animation
    const stepTime = 30;
    const steps = duration / stepTime;
    
    const custTarget = 10000;
    const techTarget = 500;
    const ratingTarget = 4.9;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      
      const custVal = Math.min(custTarget, Math.round((custTarget / steps) * currentStep));
      const techVal = Math.min(techTarget, Math.round((techTarget / steps) * currentStep));
      const ratingVal = Math.min(ratingTarget, parseFloat(((ratingTarget / steps) * currentStep).toFixed(1)));

      setCustomersCount(custVal);
      setTechniciansCount(techVal);
      setRatingCount(ratingVal);

      if (currentStep >= steps) {
        clearInterval(timer);
        setCustomersCount(custTarget);
        setTechniciansCount(techTarget);
        setRatingCount(ratingTarget);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBooking({
      city: selectedCity,
      category: searchCategory,
    });
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center py-20 px-4 sm:px-6 md:px-8 overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300" id="hero">
      
      {/* Absolute Background Canvas - High contrast elegant layout with visual gradients and high-res Unsplash backdrop */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-15 pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1600" 
          alt="Premium home interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent dark:from-slate-950 dark:via-slate-950/70" />
      </div>

      {/* Modern fluid ambient blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#00C853]/5 dark:bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left column hero text (7/12 cols) */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 bg-blue-100/70 dark:bg-blue-900/40 text-[#0F62FE] dark:text-blue-400 py-1.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#FFB300] fill-[#FFB300]/25 animate-spin" />
            <span>5-Star Rated Across India</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Book Trusted <span className="text-[#0F62FE] dark:text-blue-400">AC Repair</span>, <span className="text-[#00C853]">Plumber</span> & Electrician Near You
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-medium">
            Verified Professionals • Same Day Service • Upfront Flat Pricing • AI-Powered Speed
          </p>

          {/* Quick Booking Search Container */}
          <form 
            onSubmit={handleSearchSubmit}
            className="bg-white dark:bg-slate-900/90 p-3 rounded-3xl border border-slate-150 dark:border-slate-800 shadow-xl max-w-xl mx-auto lg:mx-0 flex flex-col sm:flex-row gap-2 relative z-20 backdrop-blur-md"
          >
            {/* City selection */}
            <div className="flex-1 flex items-center gap-2 px-3 border-r border-slate-100 dark:border-slate-800/80">
              <MapPin className="w-5 h-5 text-red-500 shrink-0" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-transparent font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                id="hero-city-select"
              >
                {INDIAN_CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Service Category */}
            <div className="flex-1 flex items-center gap-2 px-3">
              <Search className="w-5 h-5 text-blue-500 shrink-0" />
              <select
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
                className="w-full bg-transparent font-semibold text-xs sm:text-sm text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                id="hero-category-select"
              >
                <option value="ac">AC Repair & Service</option>
                <option value="plumbing">Plumbing Diagnostics</option>
                <option value="electrical">Electrical Fixes</option>
                <option value="smarthome">Smart Home setups</option>
              </select>
            </div>

            {/* Instant Book Trigger */}
            <button
              type="submit"
              className="bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 whitespace-nowrap cursor-pointer"
              id="hero-search-submit"
            >
              Book Service
            </button>
          </form>

          {/* Trust points */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4.5 h-4.5 text-[#00C853]" />
              No-Questions-Asked Damage Cover up to ₹10,000
            </span>
          </div>
        </div>

        {/* Right column (Bento Statistics grid, 5/12 cols) */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
          
          {/* Happy Customers */}
          <div className="bg-white/85 dark:bg-slate-900/80 p-5 rounded-3xl border border-blue-500/10 shadow-md backdrop-blur-md relative overflow-hidden group hover:scale-105 transition-transform duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-xl" />
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center mb-3">
              <Users className="w-5 h-5 text-[#0F62FE]" />
            </div>
            <div className="text-3xl font-extrabold font-display text-slate-900 dark:text-white" id="hero-stat-customers">
              {customersCount.toLocaleString()}+
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1">Happy Customers</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">Across major Indian cities</p>
          </div>

          {/* Expert Technicians */}
          <div className="bg-white/85 dark:bg-slate-900/80 p-5 rounded-3xl border border-blue-500/10 shadow-md backdrop-blur-md relative overflow-hidden group hover:scale-105 transition-transform duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full blur-xl" />
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mb-3">
              <Briefcase className="w-5 h-5 text-[#00C853]" />
            </div>
            <div className="text-3xl font-extrabold font-display text-slate-900 dark:text-white" id="hero-stat-technicians">
              {techniciansCount}+
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1">Expert Partners</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">Background verified & trained</p>
          </div>

          {/* Average Rating */}
          <div className="bg-white/85 dark:bg-slate-900/80 p-5 rounded-3xl border border-blue-500/10 shadow-md backdrop-blur-md relative overflow-hidden group hover:scale-105 transition-transform duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-xl" />
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center mb-3">
              <Star className="w-5 h-5 text-[#FFB300] fill-[#FFB300]" />
            </div>
            <div className="text-3xl font-extrabold font-display text-slate-900 dark:text-white" id="hero-stat-rating">
              {ratingCount.toFixed(1)}★
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1">Doorstep Rating</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">Verified reviews on Google</p>
          </div>

          {/* 24/7 Support Helpline */}
          <div className="bg-white/85 dark:bg-slate-900/80 p-5 rounded-3xl border border-blue-500/10 shadow-md backdrop-blur-md relative overflow-hidden group hover:scale-105 transition-transform duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/5 rounded-full blur-xl" />
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center mb-3">
              <HelpCircle className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-extrabold font-display text-slate-900 dark:text-white" id="hero-stat-support">
              {supportState}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-bold mt-1">Live Help Center</p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">Call / WhatsApp helpdesk</p>
          </div>

          {/* CTA Link below stats */}
          <div className="col-span-2 pt-2 text-center lg:text-left flex flex-col sm:flex-row gap-3">
            <button
              onClick={onOpenBecomeTechnician}
              className="flex-1 bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 text-[#00C853] font-bold py-3.5 px-6 rounded-2xl border border-[#00C853]/20 hover:border-[#00C853]/40 text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              id="hero-become-partner-btn"
            >
              <span>Join as Geepy Partner 🤝</span>
              <ArrowRight className="w-4 h-4 text-[#00C853]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
