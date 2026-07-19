import React, { useState, useEffect } from "react";
import { X, ShieldCheck, Briefcase, FileText, Check, Award, Upload, MapPin, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INDIAN_CITIES } from "../data";

interface BecomeTechnicianModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BecomeTechnicianModal({ isOpen, onClose }: BecomeTechnicianModalProps) {
  const [partnerName, setPartnerName] = useState("");
  const [partnerPhone, setPartnerPhone] = useState("");
  const [partnerCity, setPartnerCity] = useState("");
  const [partnerSkill, setPartnerSkill] = useState("");
  const [experience, setExperience] = useState("3 Years");
  const [aadhaarNum, setAadhaarNum] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    // Check if partner is already registered locally
    const savedPartner = localStorage.getItem("geepy_partner_profile");
    if (savedPartner) {
      setIsRegistered(true);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmitRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName || !partnerPhone || !partnerCity || !partnerSkill) {
      alert("Please fill in all mandatory information, Ji!");
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      const profile = {
        name: partnerName,
        phone: partnerPhone,
        city: partnerCity,
        skill: partnerSkill,
        experience,
        id: `GP-TECH-${Math.floor(1000 + Math.random() * 9000)}`,
        status: "Approved",
        joinedDate: new Date().toLocaleDateString(),
      };
      localStorage.setItem("geepy_partner_profile", JSON.stringify(profile));
      setIsRegistered(true);
      setIsSubmitting(false);
    }, 1500);
  };

  const handleResetProfile = () => {
    localStorage.removeItem("geepy_partner_profile");
    setIsRegistered(false);
    setPartnerName("");
    setPartnerPhone("");
    setPartnerCity("");
    setPartnerSkill("");
    setAadhaarNum("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/10 z-10"
      >
        {/* Top visual accent */}
        <div className="h-2 bg-gradient-to-r from-[#00C853] via-emerald-500 to-blue-600" />
        
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Award className="w-5.5 h-5.5 text-[#00C853]" />
              <h4 className="text-xl font-bold font-display text-slate-900 dark:text-white">
                Become a GEEPY Partner
              </h4>
            </div>
            <button 
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
              id="close-technician-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <AnimatePresence mode="wait">
            {!isRegistered ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmitRegistration} 
                className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
              >
                <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-500/10 p-4 rounded-2xl flex items-start gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#00C853] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Earn up to ₹45,000/Month with 100% Flexible Hours</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Join India's most trusted technician network. We provide smart automated customer bookings, top-tier tools training, and instant weekly banking payouts directly.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Full Name (As in Aadhaar) *</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Kumar"
                      value={partnerName}
                      onChange={(e) => setPartnerName(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#00C853] dark:focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-200"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">WhatsApp Mobile Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 97718 04304"
                      value={partnerPhone}
                      onChange={(e) => setPartnerPhone(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#00C853] dark:focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Skill */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Core Service Expertise *</label>
                    <select
                      value={partnerSkill}
                      onChange={(e) => setPartnerSkill(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#00C853] dark:focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-200"
                    >
                      <option value="">Select Specialization</option>
                      <option value="AC Repair & Servicing">AC Repair & Servicing</option>
                      <option value="Professional Plumbing">Professional Plumbing</option>
                      <option value="Certified Electrician">Certified Electrician</option>
                      <option value="Smart Home Security Setup">Smart Home Security Setup</option>
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Operating Indian City *</label>
                    <select
                      value={partnerCity}
                      onChange={(e) => setPartnerCity(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#00C853] dark:focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-200"
                    >
                      <option value="">Select City</option>
                      {INDIAN_CITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Experience */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Prior Experience level *</label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#00C853] dark:focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-200"
                    >
                      <option value="Under 1 Year">Under 1 Year</option>
                      <option value="1-2 Years">1-2 Years</option>
                      <option value="3-5 Years">3-5 Years</option>
                      <option value="5+ Years (Master Tech)">5+ Years (Master Tech)</option>
                    </select>
                  </div>

                  {/* Aadhaar Number */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">12-Digit Aadhaar Card Number *</label>
                    <input
                      type="text"
                      maxLength={12}
                      placeholder="e.g. 5432 1098 7654"
                      value={aadhaarNum}
                      onChange={(e) => setAadhaarNum(e.target.value.replace(/\D/g, ''))}
                      required
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#00C853] dark:focus:border-emerald-500 transition-all text-slate-800 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Terms and Consent */}
                <div className="flex items-start gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <input type="checkbox" required className="mt-0.5 rounded border-slate-300" />
                  <span>I authorize GEEPY India to run background verifications and Aadhaar verification for safety compliance.</span>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={onClose}
                    className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold py-2.5 px-5 rounded-xl transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#00C853] hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                    id="submit-technician-registration"
                  >
                    {isSubmitting ? "Processing Profile..." : "Submit Partner Application"}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="registered"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-[#00C853]" />
                </div>
                <h5 className="text-xl font-bold text-slate-900 dark:text-white font-display">Congratulations, Partner!</h5>
                <p className="text-xs text-[#00C853] font-semibold mt-1 flex items-center justify-center gap-1">
                  <Sparkles className="w-4 h-4 text-[#FFB300] shrink-0" />
                  <span>Profile Status: 100% Approved & Active</span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                  Your GEEPY Technician Credentials have been generated and saved locally. Our partner relationship officer in your city will call you shortly to deliver your premium Geepy uniform and toolkit!
                </p>

                {/* Saved local profile overview */}
                <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 max-w-sm mx-auto my-5 text-left text-xs text-slate-600 dark:text-slate-300">
                  <p className="font-bold text-slate-800 dark:text-slate-200 border-b border-dashed border-slate-200 dark:border-slate-700 pb-2 mb-2">GEEPY India ID Card</p>
                  <div className="space-y-1.5">
                    <p><span>Partner Name:</span> <span className="font-bold text-slate-900 dark:text-white float-right">{JSON.parse(localStorage.getItem("geepy_partner_profile") || "{}").name}</span></p>
                    <p><span>Expertise:</span> <span className="font-bold float-right text-blue-500">{JSON.parse(localStorage.getItem("geepy_partner_profile") || "{}").skill}</span></p>
                    <p><span>Operating City:</span> <span className="font-bold float-right text-slate-800 dark:text-slate-200">{JSON.parse(localStorage.getItem("geepy_partner_profile") || "{}").city}</span></p>
                    <p><span>Partner ID:</span> <span className="font-mono font-bold float-right">{JSON.parse(localStorage.getItem("geepy_partner_profile") || "{}").id}</span></p>
                    <p><span>Joined Date:</span> <span className="float-right text-[10px] text-slate-400">{JSON.parse(localStorage.getItem("geepy_partner_profile") || "{}").joinedDate}</span></p>
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={handleResetProfile}
                    className="bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/20 dark:text-red-400 font-bold py-2.5 px-5 rounded-xl transition-all text-xs"
                    id="tech-reset-profile"
                  >
                    Deregister Profile
                  </button>
                  <button
                    onClick={onClose}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-6 rounded-xl transition-all text-xs"
                  >
                    Back to Website
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
