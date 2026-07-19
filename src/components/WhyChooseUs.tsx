import React from "react";
import { ShieldAlert, CreditCard, Sparkles, UserCheck, FlameKindling, Zap } from "lucide-react";

export default function WhyChooseUs() {
  const pillars = [
    {
      icon: <ShieldAlert className="w-6 h-6 text-[#0F62FE]" />,
      bg: "bg-blue-50 dark:bg-blue-950/40",
      title: "30-Day Doorstep Warranty",
      desc: "If any issues arise from our service within 30 days, we'll re-visit and fix it 100% free of charge. No questions asked."
    },
    {
      icon: <CreditCard className="w-6 h-6 text-[#00C853]" />,
      bg: "bg-emerald-50 dark:bg-emerald-950/40",
      title: "No Hidden Doorstep Charges",
      desc: "Our pricing is fully flat and upfront. Review detailed spare-part price lists before any replacement begins."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-[#FFB300]" />,
      bg: "bg-amber-50 dark:bg-amber-950/40",
      title: "Triple-Verified Professionals",
      desc: "All technicians undergo Aadhaar screening, professional competency training, and strict criminal background checks."
    },
    {
      icon: <Zap className="w-6 h-6 text-purple-500" />,
      bg: "bg-purple-50 dark:bg-purple-950/40",
      title: "Express same-day speed",
      desc: "Need urgent repairs? Our AI-powered dispatch system ensures a certified nearby master technician arrives in 90 minutes."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 md:px-8 bg-white dark:bg-slate-900 transition-colors duration-300" id="why-choose-us">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-[#00C853] bg-emerald-100/60 dark:bg-emerald-900/40 px-3 py-1 rounded-full uppercase">
            Why Choose Geepy
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            Setting the Gold Standard for Indian Home Services
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Unlike local unorganized mechanics, GEEPY bridges the gap between expert workmanship, transparent upfront pricing, and absolute household safety.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item, idx) => (
            <div 
              key={idx}
              className="bg-slate-50/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/10 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-4 shrink-0 transition-transform group-hover:scale-110 duration-300`}>
                {item.icon}
              </div>
              <h4 className="text-sm font-bold font-display text-slate-900 dark:text-white mb-2 tracking-tight">
                {item.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-auto">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Highlight Bar */}
        <div className="mt-14 bg-gradient-to-r from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg border border-white/5">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#0F62FE]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 relative z-10 text-center md:text-left">
            <span className="text-[10px] font-bold tracking-widest text-[#FFB300] bg-[#FFB300]/10 px-2.5 py-1 rounded-full uppercase">
              ✨ SAFETY ASSURANCE
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-display mt-2">₹10,000 Doorstep Insurance Shield</h3>
            <p className="text-xs text-slate-300 max-w-xl">
              We care about your home. That's why every single service booked through GEEPY is backed by a complimentary ₹10,000 safety damage insurance coverage.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 relative z-10 bg-white/10 px-4 py-2 rounded-2xl border border-white/10 text-xs font-mono">
            <span>🛡️ Safety compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
}
