import React from "react";
import { Phone, MessageCircle, HelpCircle, Shield } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[#0F62FE]/90 text-white text-xs py-2 px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center border-b border-white/10 relative z-40 gap-2">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5 font-medium opacity-90">
          <Shield className="w-3.5 h-3.5 text-[#FFB300]" />
          India's Most Trusted Network • 100% Verified Technicians
        </span>
      </div>
      <div className="flex items-center gap-5">
        <a 
          href="tel:+919771804304" 
          className="flex items-center gap-1.5 hover:text-[#FFB300] transition-colors font-semibold"
          id="top-bar-call"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Support: +91 9771804304</span>
        </a>
        <a 
          href="https://wa.me/919771804304?text=Hi%20Geepy!%20I%20want%20to%20book%20a%20home%20service." 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-[#00C853] transition-colors font-semibold"
          id="top-bar-whatsapp"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#00C853] fill-[#00C853]/20" />
          <span>WhatsApp Chat</span>
        </a>
        <span className="hidden md:inline opacity-60">|</span>
        <span className="hidden md:flex items-center gap-1 opacity-80">
          <HelpCircle className="w-3.5 h-3.5" />
          24/7 Helpline Support
        </span>
      </div>
    </div>
  );
}
