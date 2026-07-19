import React, { useState } from "react";
import { Phone, MessageCircle, ArrowUp, RefreshCw } from "lucide-react";
import { useGeepy } from "./context/GeepyContext";
import TopBar from "./components/TopBar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import ServiceTabs from "./components/ServiceTabs";
import HowItWorks from "./components/HowItWorks";
import PricingCalculator from "./components/PricingCalculator";
import Testimonials from "./components/Testimonials";
import FaqSection from "./components/FaqSection";
import BlogPreview from "./components/BlogPreview";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import BecomeTechnicianModal from "./components/BecomeTechnicianModal";
import AiChatWidget from "./components/AiChatWidget";
import CustomerDashboard from "./components/CustomerDashboard";
import TechnicianDashboard from "./components/TechnicianDashboard";
import AdminDashboard from "./components/AdminDashboard";
import CompanyInfoHub from "./components/CompanyInfoHub";
import { ServiceItem } from "./types";

export default function App() {
  const { bookings, incomingLeads, techProfile } = useGeepy();
  
  // Interactive Simulator view state: "website" | "customer" | "technician" | "admin" | "policies"
  const [viewMode, setViewMode] = useState<"website" | "customer" | "technician" | "admin" | "policies">("website");
  const [activePolicyTab, setActivePolicyTab] = useState<"privacy" | "terms" | "refund" | "about" | "contact" | "blog" | "faq">("privacy");

  // Modal open states for homepage fallbacks
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<ServiceItem | null>(null);
  const [isBecomeTechOpen, setIsBecomeTechOpen] = useState(false);

  // When homepage triggers booking, we switch viewMode directly to Customer Portal
  // so the user can experience the fully premium maps, checkout and live-scooter transit dashboard!
  const handleOpenBooking = (service: ServiceItem | null = null) => {
    setViewMode("customer");
  };

  const handleHeroBookingPrefill = (prefillOptions?: any) => {
    setViewMode("customer");
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPolicy = (tab: "privacy" | "terms" | "refund" | "about" | "contact" | "blog" | "faq") => {
    setActivePolicyTab(tab);
    setViewMode("policies");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors duration-300 relative">
      
      {/* =========================================================================
          PERSISTENT INTERACTIVE MARKETPLACE SIMULATOR BAR (STAYS AT THE VERY TOP)
          ========================================================================= */}
      <div className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-base animate-pulse">🎯</span>
          <div>
            <span className="font-black font-display text-[10px] sm:text-xs tracking-wider text-slate-300 uppercase block">
              GEEPY Indian Marketplace Sandbox
            </span>
            <span className="text-[9px] text-slate-400 block -mt-0.5">
              Switch roles in real-time to test lead distribution and tracking!
            </span>
          </div>
        </div>

        {/* WORKSPACE SWITCHER PILLS */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setViewMode("website")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all flex items-center gap-1 cursor-pointer ${
              viewMode === "website"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-white"
            }`}
            id="sim-view-website"
          >
            <span>🌐 Website</span>
          </button>
          
          <button
            onClick={() => setViewMode("customer")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all flex items-center gap-1 relative cursor-pointer ${
              viewMode === "customer"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-white"
            }`}
            id="sim-view-customer"
          >
            <span>📱 Customer Portal</span>
            {bookings.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 bg-[#00C853] text-slate-950 font-black text-[9px] rounded-full flex items-center justify-center animate-bounce border-2 border-slate-950">
                {bookings.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setViewMode("technician")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all flex items-center gap-1 relative cursor-pointer ${
              viewMode === "technician"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-white"
            }`}
            id="sim-view-technician"
          >
            <span>🛠️ Tech App</span>
            {incomingLeads.length > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 bg-red-500 text-white font-black text-[9px] rounded-full flex items-center justify-center animate-ping border-2 border-slate-950">
                {incomingLeads.length}
              </span>
            ) : null}
          </button>

          <button
            onClick={() => setViewMode("admin")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black transition-all flex items-center gap-1 relative cursor-pointer ${
              viewMode === "admin"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/20"
                : "text-slate-400 hover:text-white"
            }`}
            id="sim-view-admin"
          >
            <span>📊 SaaS Admin</span>
          </button>
        </div>

        {/* STATUS HUD (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-3.5 text-[10px] font-mono text-slate-400">
          <p className="flex items-center gap-1">
            <span>Ramesh:</span>
            <span className={`font-bold ${techProfile.status === "Available" ? "text-[#00C853]" : "text-amber-400"}`}>
              ● {techProfile.status}
            </span>
          </p>
          <span className="text-slate-700">|</span>
          <p>Lead wallet: <span className="text-white font-bold">₹{techProfile.walletBalance}</span></p>
          <span className="text-slate-700">|</span>
          <p>Active plan: <span className="text-[#FFB300] font-bold">{techProfile.activePlan}</span></p>
        </div>
      </div>

      {/* =========================================================================
          DYNAMIC VIEWPORT RENDER ENGINE
          ========================================================================= */}
      
      {/* 1. VIEW MODE: STANDARD CONSUMER LANDING PAGE WEBSITE */}
      {viewMode === "website" && (
        <>
          <TopBar />
          <Header 
            onOpenBooking={() => handleOpenBooking(null)} 
            onOpenBecomeTechnician={() => setIsBecomeTechOpen(true)} 
          />
          <Hero 
            onOpenBooking={handleHeroBookingPrefill}
            onOpenBecomeTechnician={() => setIsBecomeTechOpen(true)}
          />
          <WhyChooseUs />
          <ServiceTabs onSelectService={handleOpenBooking} />
          <HowItWorks />
          <PricingCalculator onOpenBooking={handleOpenBooking} />
          <Testimonials />
          <FaqSection />
          <BlogPreview />
          <Footer onSelectPolicy={handleSelectPolicy} />
        </>
      )}

      {/* 2. VIEW MODE: CUSTOMER BOOKING SYSTEM & LIVE TRACKING PORTAL */}
      {viewMode === "customer" && (
        <>
          <TopBar />
          <Header 
            onOpenBooking={() => handleOpenBooking(null)} 
            onOpenBecomeTechnician={() => setIsBecomeTechOpen(true)} 
          />
          <CustomerDashboard />
          <Footer onSelectPolicy={handleSelectPolicy} />
        </>
      )}

      {/* 3. VIEW MODE: TECHNICIAN WORKSPACE PORTAL */}
      {viewMode === "technician" && (
        <>
          <TopBar />
          <Header 
            onOpenBooking={() => handleOpenBooking(null)} 
            onOpenBecomeTechnician={() => setIsBecomeTechOpen(true)} 
          />
          <TechnicianDashboard />
          <Footer onSelectPolicy={handleSelectPolicy} />
        </>
      )}

      {/* 4. VIEW MODE: SAAS ADMIN DASHBOARD SYSTEM */}
      {viewMode === "admin" && (
        <>
          <TopBar />
          <Header 
            onOpenBooking={() => handleOpenBooking(null)} 
            onOpenBecomeTechnician={() => setIsBecomeTechOpen(true)} 
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AdminDashboard />
          </div>
          <Footer onSelectPolicy={handleSelectPolicy} />
        </>
      )}

      {/* 5. VIEW MODE: CORPORATE HUB & LEGAL POLICIES */}
      {viewMode === "policies" && (
        <>
          <TopBar />
          <Header 
            onOpenBooking={() => handleOpenBooking(null)} 
            onOpenBecomeTechnician={() => setIsBecomeTechOpen(true)} 
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <CompanyInfoHub 
              initialTab={activePolicyTab} 
              onClose={() => setViewMode("website")} 
            />
          </div>
          <Footer onSelectPolicy={handleSelectPolicy} />
        </>
      )}

      {/* =========================================================================
          FLOATING ACTION UTILITY TRIGGERS
          ========================================================================= */}
      
      {/* WhatsApp Fast Dispatch Direct Link */}
      <a 
        href="https://wa.me/919771804304?text=Namaste%20Geepy!%20I%20need%20urgent%20doorstep%20assistance." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-24 left-6 z-40 w-12 h-12 rounded-full bg-[#00C853] text-white flex items-center justify-center shadow-lg hover:scale-110 hover:bg-[#009624] transition-all cursor-pointer"
        title="Urgent WhatsApp Dispatch"
        id="floating-whatsapp-action"
      >
        <MessageCircle className="w-5.5 h-5.5 fill-white/15" />
      </a>

      {/* Emergency Call Hotline Bubble */}
      <a 
        href="tel:+919771804304" 
        className="fixed bottom-38 left-6 z-40 w-12 h-12 rounded-full bg-[#0F62FE] text-white flex items-center justify-center shadow-lg hover:scale-110 hover:bg-blue-600 transition-all cursor-pointer"
        title="Emergency Support Call"
        id="floating-call-action"
      >
        <Phone className="w-5.5 h-5.5" />
      </a>

      {/* Premium Gemini AI Powered Assistant Chat Widget */}
      <AiChatWidget onOpenBooking={() => handleOpenBooking(null)} />

      {/* Become Technician Registration Modal Overlay */}
      {isBecomeTechOpen && (
        <BecomeTechnicianModal 
          isOpen={isBecomeTechOpen} 
          onClose={() => setIsBecomeTechOpen(false)} 
        />
      )}
      
    </div>
  );
}
