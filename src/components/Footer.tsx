import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Wrench, Shield, CheckCircle } from "lucide-react";

interface FooterProps {
  onSelectPolicy?: (tab: "privacy" | "terms" | "refund" | "about" | "contact" | "blog" | "faq") => void;
}

export default function Footer({ onSelectPolicy }: FooterProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-white/5 relative overflow-hidden text-xs sm:text-sm">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/5 pb-12">
        
        {/* Brand Information (4/12 cols) */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollToSection("hero")}>
            <div className="w-9 h-9 rounded-xl bg-[#0F62FE] flex items-center justify-center text-white">
              <Wrench className="w-5 h-5 rotate-45" />
            </div>
            <span className="text-xl font-extrabold font-display text-white tracking-tight">
              GEEPY
              <span className="text-[8px] font-mono font-bold bg-[#FFB300]/10 text-[#FFB300] px-1.5 py-0.5 rounded ml-1">
                INDIA
              </span>
            </span>
          </div>
          
          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            India's Most Trusted Home Service & Technician Network. Providing 5-star AC repair, plumbing, electrical checks, and smart home automation with 100% verified specialists.
          </p>

          <div className="space-y-2.5 pt-2 text-xs">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#0F62FE] shrink-0" />
              <span>HSR Layout Sector 3, Block C, Bengaluru, KA - 560102</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#00C853] shrink-0" />
              <a href="tel:+919771804304" className="hover:text-white transition-colors">+91 9771804304</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#FFB300] shrink-0" />
              <a href="mailto:care@geepy.in" className="hover:text-white transition-colors">care@geepy.in</a>
            </div>
          </div>
        </div>

        {/* Quick Links Menu (2/12 cols) */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="font-bold text-white uppercase tracking-wider text-xs">Explore Geepy</h4>
          <ul className="space-y-2 text-xs">
            <li><button onClick={() => handleScrollToSection("hero")} className="hover:text-white transition-colors text-left">Home Base</button></li>
            <li><button onClick={() => handleScrollToSection("services")} className="hover:text-white transition-colors text-left">Doorstep Services</button></li>
            <li><button onClick={() => handleScrollToSection("pricing")} className="hover:text-white transition-colors text-left">Interactive Pricing</button></li>
            <li><button onClick={() => handleScrollToSection("why-choose-us")} className="hover:text-white transition-colors text-left">About Geepy Shield</button></li>
            <li><button onClick={() => handleScrollToSection("blogs")} className="hover:text-white transition-colors text-left">Master Guides</button></li>
          </ul>
        </div>

        {/* Cities In India (3/12 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-bold text-white uppercase tracking-wider text-xs">Active Service Hubs</h4>
          <p className="text-xs text-slate-500 leading-relaxed mb-1">Operating in premium sectors across:</p>
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
            <span>• Bengaluru</span>
            <span>• Delhi NCR</span>
            <span>• Mumbai</span>
            <span>• Hyderabad</span>
            <span>• Pune</span>
            <span>• Chennai</span>
            <span>• Kolkata</span>
            <span>• Patna</span>
          </div>
        </div>

        {/* Newsletter Subscription (3/12 cols) */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-bold text-white uppercase tracking-wider text-xs">Subscribe to Safety</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Get season safety tips, AC diagnostics checklists, and exclusive festival promo offers directly in your inbox.
          </p>

          {!isSubscribed ? (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email..."
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#0F62FE] text-white flex-1"
              />
              <button
                type="submit"
                className="bg-[#0F62FE] hover:bg-blue-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md transition-colors cursor-pointer"
                id="footer-subscribe-submit"
                title="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-1.5 text-[#00C853] text-xs bg-[#00C853]/10 border border-[#00C853]/10 py-2 px-3 rounded-xl">
              <CheckCircle className="w-4 h-4" />
              <span>Subscribed, Ji! Check your email.</span>
            </div>
          )}

          <div className="flex items-center gap-1.5 text-[10px] text-slate-500 pt-2">
            <Shield className="w-3.5 h-3.5 text-blue-500 shrink-0" />
            <span>Complies with Indian SPAM laws.</span>
          </div>
        </div>
      </div>

      {/* Underbar Copyrights */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
        <p>© 2026 GEEPY Home Services Pvt. Ltd. All rights reserved. Made with love for Indian Homeowners.</p>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 font-bold">
          <button onClick={() => onSelectPolicy?.("privacy")} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => onSelectPolicy?.("terms")} className="hover:text-white transition-colors cursor-pointer">Terms of Service</button>
          <span>•</span>
          <button onClick={() => onSelectPolicy?.("refund")} className="hover:text-white transition-colors cursor-pointer">Refund Policy</button>
          <span>•</span>
          <button onClick={() => onSelectPolicy?.("about")} className="hover:text-white transition-colors cursor-pointer">About Geepy</button>
          <span>•</span>
          <button onClick={() => onSelectPolicy?.("faq")} className="hover:text-white transition-colors cursor-pointer">FAQs</button>
          <span>•</span>
          <button onClick={() => onSelectPolicy?.("contact")} className="hover:text-white transition-colors cursor-pointer">Contact Desk</button>
        </div>
      </div>
    </footer>
  );
}
