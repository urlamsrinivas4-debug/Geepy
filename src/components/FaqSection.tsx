import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, FileText } from "lucide-react";
import { FAQS } from "../data";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq1");

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 px-4 sm:px-6 md:px-8 bg-white dark:bg-slate-900 transition-colors duration-300" id="faqs">
      <div className="max-w-4xl mx-auto">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-3 py-1 rounded-full uppercase">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            Got Questions? We Have Answers!
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Everything you need to know about booking, technician safety audits, billing, and our 30-day money-back assurance.
          </p>
        </div>

        {/* FAQs Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-slate-50/50 dark:bg-slate-800/40 rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? "border-blue-500/25 bg-white dark:bg-slate-800 shadow-md" 
                    : "border-slate-100 dark:border-slate-800 hover:border-slate-250 dark:hover:border-slate-700"
                }`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4.5 flex items-center justify-between gap-4 font-bold text-slate-800 dark:text-slate-100 select-none cursor-pointer"
                  id={`faq-toggle-${faq.id}`}
                >
                  <span className="text-xs sm:text-sm font-display flex items-center gap-2.5">
                    <HelpCircle className="w-4.5 h-4.5 text-[#0F62FE] shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  
                  <span className="shrink-0 p-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Smooth Expandable Body */}
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-350 leading-relaxed border-t border-dashed border-slate-100 dark:border-slate-700">
                    <p className="mt-2">{faq.answer}</p>
                    <div className="mt-3.5 flex items-center gap-1 text-[10px] font-mono text-slate-400">
                      <FileText className="w-3 h-3 text-slate-400" />
                      <span>Category: {faq.category}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
