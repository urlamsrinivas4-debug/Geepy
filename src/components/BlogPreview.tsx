import React, { useState } from "react";
import { BookOpen, User, Calendar, Clock, X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BlogPost } from "../types";
import { BLOGS } from "../data";

export default function BlogPreview() {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 md:px-8 bg-slate-50 dark:bg-slate-950 transition-colors duration-300" id="blogs">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-widest text-[#0F62FE] dark:text-blue-400 bg-blue-100/60 dark:bg-blue-900/40 px-3 py-1 rounded-full uppercase">
            GEEPY Expert Guides
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            Tips & Advice From Our Master Technicians
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Read engineering advice to reduce utility costs, prevent electrical hazard short-circuits, and lengthen home appliance lifespans.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOGS.map((blog) => (
            <div
              key={blog.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md hover:border-blue-500/10 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              onClick={() => setSelectedBlog(blog)}
            >
              {/* Image thumbnail */}
              <div className="h-48 w-full overflow-hidden relative shrink-0">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-3 left-3 bg-[#0F62FE] text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>

              {/* Card body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  {/* Meta items */}
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-semibold uppercase">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {blog.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {blog.readTime}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold font-display text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-[#0F62FE] transition-colors">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed pt-1">
                    {blog.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-50 dark:border-slate-850/50 flex items-center justify-between text-xs font-bold text-[#0F62FE] dark:text-blue-400">
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold line-clamp-1">{blog.author}</span>
                  </span>
                  
                  <span className="flex items-center gap-0.5 hover:underline text-xs">
                    Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal display of full blog content */}
        <AnimatePresence>
          {selectedBlog && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedBlog(null)}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-blue-500/10 z-10 max-h-[85vh] flex flex-col"
              >
                {/* Blog Cover Image header */}
                <div className="h-56 sm:h-64 w-full relative shrink-0">
                  <img 
                    src={selectedBlog.image} 
                    alt={selectedBlog.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                  
                  <button
                    onClick={() => setSelectedBlog(null)}
                    className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md hover:bg-slate-900 p-2 rounded-full text-white transition-colors"
                    id="close-blog-modal-btn"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>

                  <span className="absolute bottom-4 left-6 bg-[#00C853] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {selectedBlog.category}
                  </span>
                </div>

                {/* Article body content */}
                <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                  <div className="flex flex-wrap items-center gap-4 text-slate-400 font-semibold text-[10px] uppercase">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" /> By {selectedBlog.author}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {selectedBlog.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {selectedBlog.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white tracking-tight leading-tight">
                    {selectedBlog.title}
                  </h3>

                  <div className="border-t border-dashed border-slate-100 dark:border-slate-800 pt-4 mt-2">
                    <p className="whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300">
                      {selectedBlog.content}
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl mt-6 flex items-start gap-3">
                    <span className="text-xl">💡</span>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200 text-xs">A note from GEEPY:</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Need a specialist to look at your electrical or AC units? Don't risk DIY failures. Book a verified Geepy engineer in under 2 hours with ₹10,000 damage protection cover!</p>
                    </div>
                  </div>
                </div>

                {/* Bottom closing action bar */}
                <div className="p-4 bg-slate-50 dark:bg-slate-950/40 border-t border-slate-100 dark:border-slate-850 flex justify-end shrink-0">
                  <button
                    onClick={() => setSelectedBlog(null)}
                    className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold py-2 px-5 rounded-xl text-xs"
                  >
                    Close Article
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
