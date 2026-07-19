import React, { useState } from "react";
import { Star, ShieldAlert, Sparkles, Wind, Droplet, Zap, Eye, Check, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ServiceItem } from "../types";
import { SERVICES } from "../data";

interface ServiceTabsProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function ServiceTabs({ onSelectService }: ServiceTabsProps) {
  const [activeTab, setActiveTab] = useState<"ac" | "plumbing" | "electrical" | "smarthome">("ac");

  const categories = [
    { id: "ac", label: "AC Repair & Servicing", icon: <Wind className="w-4 h-4" /> },
    { id: "plumbing", label: "Expert Plumber", icon: <Droplet className="w-4 h-4" /> },
    { id: "electrical", label: "Certified Electrician", icon: <Zap className="w-4 h-4" /> },
    { id: "smarthome", label: "Smart Home & CCTV", icon: <Eye className="w-4 h-4" /> }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 md:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300" id="services">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#0F62FE] dark:text-blue-400 bg-blue-100/60 dark:bg-blue-900/40 px-3 py-1 rounded-full uppercase">
            Our Premium Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            Services Configured for Modern Indian Homes
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Select a category to view instant upfront pricing, complete service inclusions, and transparent labor estimates.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 ${
                activeTab === cat.id
                  ? 'bg-[#0F62FE] text-white shadow-lg shadow-blue-500/10'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Services Display Grid with fluid animate-on-switch */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="wait">
            {SERVICES.filter(s => s.category === activeTab).map((service) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row group"
              >
                {/* Service card image left */}
                <div className="w-full sm:w-2/5 h-48 sm:h-auto relative overflow-hidden shrink-0">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 text-[#FFB300] fill-[#FFB300]" />
                    <span>{service.rating} ({service.reviewsCount} reviews)</span>
                  </div>
                </div>

                {/* Service Card details right */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[#0F62FE] dark:text-blue-400">
                      ⏱️ {service.duration} DOORSTEP JOB
                    </span>
                    <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight mt-1">
                      {service.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2.5">
                      {service.description}
                    </p>

                    {/* Short benefits bullets */}
                    <div className="mt-4 space-y-1.5 border-t border-dashed border-slate-100 dark:border-slate-800/80 pt-3">
                      {service.benefits.slice(0, 2).map((ben, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                          <Check className="w-3.5 h-3.5 text-[#00C853] shrink-0 mt-0.5" />
                          <span>{ben}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-slate-400">Doorstep Flat Rate</p>
                      <p className="text-lg font-extrabold text-slate-900 dark:text-white">₹{service.price}</p>
                    </div>

                    <button
                      onClick={() => onSelectService(service)}
                      className="bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-xl text-xs shadow-sm hover:shadow-md transition-all cursor-pointer"
                      id={`book-service-btn-${service.id}`}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
