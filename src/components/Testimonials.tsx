import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 px-4 sm:px-6 md:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300" id="testimonials">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-[#FFB300] bg-amber-100/60 dark:bg-amber-900/40 px-3 py-1 rounded-full uppercase">
            Client Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            What Indian Homeowners Say About Us
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Read transparent, uncensored experiences from families who trusted GEEPY specialists to keep their home equipment running perfectly.
          </p>
        </div>

        {/* Carousel Card Box */}
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 sm:p-10 shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center gap-8 md:gap-12 min-h-[300px]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
          <Quote className="absolute top-6 left-6 w-16 h-16 text-slate-100 dark:text-slate-800/60 pointer-events-none shrink-0" />

          {/* Customer Avatar photo left */}
          <div className="relative shrink-0 text-center relative z-10">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-md mx-auto">
              <img 
                src={current.avatar} 
                alt={current.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="mt-4">
              <h4 className="text-sm font-extrabold text-slate-950 dark:text-white leading-tight">
                {current.name}
              </h4>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold mt-0.5">
                {current.location}
              </p>
            </div>
          </div>

          {/* Review text right */}
          <div className="flex-1 space-y-4 relative z-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#FFB300] fill-[#FFB300]" />
              ))}
            </div>

            <p className="text-sm font-medium italic text-slate-700 dark:text-slate-300 leading-relaxed">
              "{current.comment}"
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-mono font-bold text-blue-500 bg-blue-50 dark:bg-blue-950/40 px-2 py-1 rounded">
                ⚙️ {current.serviceUsed}
              </span>
              <span className="text-[10px] font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-1 rounded flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-[#00C853]" /> Verified GEEPY Job
              </span>
            </div>
          </div>

          {/* Interactive Navigation controls */}
          <div className="absolute bottom-4 right-6 flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center border border-slate-100 dark:border-slate-750 transition-all cursor-pointer"
              id="testimonial-prev-btn"
              title="Previous Review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center border border-slate-100 dark:border-slate-750 transition-all cursor-pointer"
              id="testimonial-next-btn"
              title="Next Review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
