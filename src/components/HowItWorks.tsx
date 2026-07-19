import React from "react";
import { Sparkles, CalendarCheck, ShieldCheck, Heart } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: <CalendarCheck className="w-6 h-6 text-[#0F62FE]" />,
      title: "Configure & Book Instantly",
      desc: "Select the specific service you need from our list, view transparent upfront pricing, and pick a preferred doorstep date and time slot."
    },
    {
      num: "02",
      icon: <Sparkles className="w-6 h-6 text-[#FFB300]" />,
      title: "Nearest Master Match",
      desc: "Our smart local dispatch algorithm assigns the top-rated background-verified technician near you within 120 minutes of booking confirmation."
    },
    {
      num: "03",
      icon: <ShieldCheck className="w-6 h-6 text-[#00C853]" />,
      title: "Doorstep Delivery & Safety",
      desc: "Receive premium safety-first service with genuine spare parts, pay cashless or cod, and enjoy a fully logged 30-day money-back warranty."
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 md:px-8 bg-white dark:bg-slate-900 transition-colors duration-300" id="how-it-works">
      <div className="max-w-6xl mx-auto">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1 rounded-full uppercase">
            Simple 3-Step Flow
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            How GEEPY Delivers Doorstep Magic
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            No endless haggling, no unannounced technician delays. Just complete peace of mind in three elementary steps.
          </p>
        </div>

        {/* Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Timeline continuous horizontal dashed line indicator (Desktop only) */}
          <div className="hidden md:block absolute top-[44px] inset-x-12 h-0.5 border-t-2 border-dashed border-slate-100 dark:border-slate-800 z-0" />

          {steps.map((step, idx) => (
            <div 
              key={idx}
              className="relative z-10 bg-slate-50/50 dark:bg-slate-850/50 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 hover:border-blue-500/10 hover:bg-white dark:hover:bg-slate-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Step number badge top-right */}
              <span className="absolute top-4 right-5 text-4xl font-extrabold font-mono text-slate-200 dark:text-slate-800 tracking-tighter opacity-80 select-none group-hover:text-[#0F62FE]/10 transition-colors">
                {step.num}
              </span>

              {/* Step Icon circle wrapper */}
              <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 flex items-center justify-center mb-6 shadow-md shadow-slate-100/30 dark:shadow-none transition-transform group-hover:scale-110 duration-300">
                {step.icon}
              </div>

              {/* Step content */}
              <h4 className="text-sm font-bold font-display text-slate-900 dark:text-white mb-2 tracking-tight">
                {step.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
