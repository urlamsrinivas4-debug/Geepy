import React, { useState, useEffect } from "react";
import { 
  CheckCircle, ShieldAlert, Wifi, WifiOff, CreditCard, Award, 
  UserCheck, DollarSign, Wallet, RefreshCw, Layers, TrendingUp, 
  MapPin, Clock, Phone, AlertTriangle, Play, Sparkles, PieChart, BarChart2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, BarChart, Bar, Cell 
} from "recharts";
import { useGeepy, TechStatus, SubscriptionPlanName } from "../context/GeepyContext";

// Dummy chart data for diagnostic workspace
const earningsData = [
  { day: "Mon", amount: 1200 },
  { day: "Tue", amount: 1800 },
  { day: "Wed", amount: 950 },
  { day: "Thu", amount: 2400 },
  { day: "Fri", amount: 1500 },
  { day: "Sat", amount: 3200 },
  { day: "Sun", amount: 2900 },
];

const categoryDistribution = [
  { name: "AC Servicing", count: 24, color: "#0F62FE" },
  { name: "Plumbing", count: 12, color: "#00C853" },
  { name: "Electrical", count: 18, color: "#FFB300" },
  { name: "Smart Security", count: 6, color: "#9c27b0" },
];

export default function TechnicianDashboard() {
  const {
    bookings,
    techProfile,
    transactions,
    incomingLeads,
    acceptLead,
    rejectLead,
    rechargeWallet,
    purchasePlan,
    setTechStatus,
    toggleNextJobQueue,
    verifyStartOtp,
    verifyCompleteOtp,
    submitRefundClaim
  } = useGeepy();

  // Find active ongoing jobs assigned to this technician
  const activeJob = bookings.find(
    b => b.assignedTechId === "GP-TECH-Ramesh" && ["Accepted", "Arriving", "Arrived", "In Progress"].includes(b.status)
  );

  // local form states
  const [startOtpInput, setStartOtpInput] = useState("");
  const [completeOtpInput, setCompleteOtpInput] = useState("");
  const [walletRechargeAmount, setWalletRechargeAmount] = useState("1000");
  const [rechargingState, setRechargingState] = useState(false);
  const [showRechargeModal, setShowRechargeModal] = useState(false);

  // Refund states
  const [showRefundForm, setShowRefundForm] = useState(false);
  const [refundReason, setRefundReason] = useState<"Wrong Number" | "Duplicate Lead" | "Fake Lead">("Wrong Number");
  const [refundEvidence, setRefundEvidence] = useState("");

  const handleRefundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;

    submitRefundClaim({
      bookingId: activeJob.id,
      serviceTitle: activeJob.serviceTitle,
      technicianName: techProfile.name,
      technicianPhone: techProfile.phone,
      reason: refundReason,
      evidence: refundEvidence,
      refundAmount: techProfile.leadCost || 120, // Default or actual lead cost
    });

    alert("Claim Submitted, Ji! GEEPY admin will review the evidence and approve your refund shortly.");
    setShowRefundForm(false);
    setRefundEvidence("");
  };

  // Subscription plans catalog definition
  const SUBSCRIPTION_PLANS = [
    {
      name: "Free Trial" as SubscriptionPlanName,
      price: 0,
      duration: "7 Days",
      leadsCount: "5 Genuine Leads",
      costPerLead: "FREE leads",
      popular: false,
      color: "from-slate-400 to-slate-600"
    },
    {
      name: "Basic" as SubscriptionPlanName,
      price: 4999,
      duration: "30 Days",
      leadsCount: "Unlimited leads bid",
      costPerLead: "₹150 per lead accepted",
      popular: false,
      color: "from-blue-500 to-blue-700"
    },
    {
      name: "Platinum" as SubscriptionPlanName,
      price: 9999,
      duration: "30 Days",
      leadsCount: "Unlimited leads bid",
      costPerLead: "₹140 per lead accepted",
      popular: true,
      color: "from-[#0F62FE] to-indigo-700"
    },
    {
      name: "Gold" as SubscriptionPlanName,
      price: 14999,
      duration: "30 Days",
      leadsCount: "Unlimited leads bid",
      costPerLead: "₹120 per lead accepted",
      popular: false,
      color: "from-amber-500 to-amber-700"
    },
    {
      name: "Diamond" as SubscriptionPlanName,
      price: 24999,
      duration: "60 Days",
      leadsCount: "Unlimited leads bid",
      costPerLead: "₹100 per lead accepted",
      popular: false,
      color: "from-emerald-500 to-emerald-700"
    },
  ];

  const handleWalletRechargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(walletRechargeAmount);
    if (isNaN(amt) || amt <= 0) {
      alert("Please specify a valid recharge amount, Ji.");
      return;
    }

    setRechargingState(true);
    setTimeout(() => {
      rechargeWallet(amt, "UPI Instant Pay");
      setRechargingState(false);
      setShowRechargeModal(false);
      alert(`Balle Balle! ₹${amt} recharged successfully into your Geepy Lead Wallet!`);
    }, 1500);
  };

  const handleVerifyStartOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;

    const success = verifyStartOtp(activeJob.id, startOtpInput);
    if (success) {
      alert("Job verification success! Service status is now IN PROGRESS. Start repair work safely, Ramesh!");
      setStartOtpInput("");
    } else {
      alert("Oho! Incorrect Start OTP entered. Please double-check with the customer, Ji.");
    }
  };

  const handleVerifyCompleteOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob) return;

    const success = verifyCompleteOtp(activeJob.id, completeOtpInput);
    if (success) {
      alert("Congratulations, Ramesh! Customer OTP complete verified. Wallet earnings credited!");
      setCompleteOtpInput("");
    } else {
      alert("Oho! Incorrect Complete OTP. Please check with customer screen, Ji.");
    }
  };

  return (
    <div className="w-full min-h-[85vh] bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      
      {/* Top Console Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold text-[#00C853] dark:text-emerald-400 tracking-wider uppercase bg-emerald-100/60 dark:bg-emerald-900/30 px-3 py-1 rounded-full">
            Technician Workspace Portal
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1.5 tracking-tight">
            Namaste, Partner {techProfile.name}!
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
            Manage your online status, bid on leads, purchase subscription plans, and review your weekly income.
          </p>
        </div>

        {/* STATUS TOGGLE CONSOLE CONTAINER */}
        <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-1">
          <span className="text-xs font-extrabold text-slate-400 px-2.5 uppercase tracking-wide">Status:</span>
          {[
            { id: "Available", label: "Available", color: "bg-[#00C853]", text: "text-[#00C853]" },
            { id: "Busy", label: "Busy", color: "bg-[#FFB300]", text: "text-[#FFB300]" },
            { id: "Offline", label: "Offline", color: "bg-slate-400", text: "text-slate-400" }
          ].map(st => (
            <button
              key={st.id}
              onClick={() => setTechStatus(st.id as TechStatus)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                techProfile.status === st.id
                  ? `${st.color} text-white shadow-sm font-black`
                  : "bg-transparent text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-850"
              }`}
            >
              <span className={`w-2 h-2 rounded-full bg-white ${techProfile.status === st.id ? "animate-pulse" : st.color}`} />
              <span>{st.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL: ALARM LEADS & JOB TERMINAL & performance (8/12 cols) */}
        <div className="lg:col-span-8 space-y-6">

          {/* AI LEAD DISPATCH ALARM PANEL */}
          <AnimatePresence>
            {incomingLeads.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-950 text-white rounded-3xl p-6 border-2 border-red-500 shadow-2xl relative overflow-hidden"
              >
                {/* Simulated alarming blinker backdrop */}
                <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-white/10 relative z-10">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold text-red-500 bg-red-950/50 border border-red-500/30 px-3 py-1 rounded-full uppercase animate-bounce inline-block">
                      🚨 AI DIRECT BROADCAST LEAD
                    </span>
                    <h3 className="text-lg font-black font-display tracking-tight text-white mt-1">
                      New Lead Matching near you, Ramesh!
                    </h3>
                    <p className="text-xs text-slate-400">
                      Only sent to nearest 5 online partners. First technician to accept claims the booking!
                    </p>
                  </div>

                  {/* 90-Second Timer Blinker */}
                  <div className="shrink-0 flex items-center gap-2 bg-red-950/40 border border-red-500/20 rounded-2xl px-4 py-2">
                    <Clock className="w-5 h-5 text-red-500 animate-spin" />
                    <div>
                      <span className="text-[9px] text-slate-400 block font-bold leading-none uppercase">Timer Ends</span>
                      <span className="text-xl font-mono font-black text-red-500 leading-none">
                        {incomingLeads[0].expiresInSeconds}s
                      </span>
                    </div>
                  </div>
                </div>

                {/* Lead Specifications */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 relative z-10 text-xs">
                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Service Job</span>
                    <span className="text-white font-extrabold block mt-0.5 leading-tight">{incomingLeads[0].serviceTitle}</span>
                  </div>

                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Client Payout</span>
                    <span className="text-emerald-400 font-extrabold text-sm block mt-0.5">₹{incomingLeads[0].price}</span>
                  </div>

                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">Distance Away</span>
                    <span className="text-[#FFB300] font-extrabold block mt-0.5">📍 {incomingLeads[0].distance} km away</span>
                  </div>

                  <div className="bg-white/5 p-3 rounded-2xl border border-white/5">
                    <span className="text-slate-400 block font-bold text-[9px] uppercase">My Lead Bid Cost</span>
                    <span className="text-blue-400 font-extrabold block mt-0.5">
                      {techProfile.leadCost === 0 ? "FREE (Trial)" : `₹${techProfile.leadCost}`}
                    </span>
                  </div>
                </div>

                {/* Accept/Pass Controls */}
                <div className="flex justify-end gap-3.5 relative z-10 border-t border-white/10 pt-4">
                  <button
                    onClick={() => rejectLead(incomingLeads[0].bookingId)}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-300 font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer"
                  >
                    Pass Lead ✕
                  </button>
                  <button
                    onClick={() => {
                      const won = acceptLead(incomingLeads[0].bookingId);
                      if (won) {
                        alert("Wah! Lead claimed successfully! Your status is now Busy and transit has begun.");
                      }
                    }}
                    className="bg-[#00C853] hover:bg-[#009624] text-slate-950 font-black py-2.5 px-7 rounded-xl text-xs transition-all flex items-center gap-1.5 shadow-md shadow-emerald-500/10 cursor-pointer"
                  >
                    <span>Accept & Claim Job! ⚡</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ACTIVE DISPATCH TERMINAL / OTP INPUT PAD */}
          {activeJob ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-bold text-[#0F62FE] uppercase tracking-wider block">
                    ACTIVE DOORSTEP ENGAGEMENT
                  </span>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mt-0.5">
                    Job Dispatch: <span className="font-mono text-blue-500">{activeJob.id}</span>
                  </h3>
                </div>

                {/* Queue status slider */}
                <div className="flex items-center gap-3">
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 font-bold block leading-none">NEXT JOB QUEUE</span>
                    <span className="text-[10px] text-slate-500">Enable 20 mins before end</span>
                  </div>
                  <button
                    onClick={toggleNextJobQueue}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${techProfile.nextJobQueueEnabled ? "bg-[#00C853]" : "bg-slate-200 dark:bg-slate-800"}`}
                  >
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${techProfile.nextJobQueueEnabled ? "translate-x-5" : "translate-x-0"}`} />
                  </button>
                </div>
              </div>

              {/* Transit coordinates & client address card */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-slate-600 dark:text-slate-300">
                <div className="space-y-3.5 bg-slate-50 dark:bg-slate-850 p-4.5 rounded-2xl border border-slate-150 dark:border-slate-800">
                  <span className="text-[10px] font-extrabold text-slate-400 block uppercase">CLIENT PROFILE</span>
                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">
                      Name: <span className="font-bold">{activeJob.customerName}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>Contact: <span className="font-mono">{activeJob.phone}</span></span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-red-500" />
                      <span>Flat address: <span className="font-bold text-slate-800 dark:text-slate-200">{activeJob.address}</span></span>
                    </p>
                  </div>
                </div>

                {/* OTP numerical verification terminal input pads */}
                <div className="space-y-4">
                  {/* Start OTP input pad */}
                  {activeJob.status !== "In Progress" ? (
                    <form onSubmit={handleVerifyStartOtp} className="space-y-2.5">
                      <div>
                        <span className="text-[10px] font-extrabold text-[#0F62FE] block uppercase">1. ENTER CUSTOMER START OTP</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Ask the customer for their 4-digit start PIN displayed on their screen to begin work, Ji.</p>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          maxLength={4}
                          placeholder="e.g. 5421"
                          value={startOtpInput}
                          onChange={(e) => setStartOtpInput(e.target.value.replace(/\D/g, ''))}
                          className="flex-1 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-center text-sm font-black font-mono tracking-widest outline-none focus:border-[#0F62FE]"
                        />
                        <button
                          type="submit"
                          className="bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Start Job</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Complete OTP input pad */
                    <form onSubmit={handleVerifyCompleteOtp} className="space-y-2.5">
                      <div>
                        <span className="text-[10px] font-extrabold text-emerald-500 block uppercase">2. ENTER CUSTOMER COMPLETE OTP</span>
                        <p className="text-[10px] text-slate-400 mt-0.5">Ask the customer for their 4-digit completion PIN once you finish servicing their unit, Ji.</p>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          maxLength={4}
                          placeholder="e.g. 8976"
                          value={completeOtpInput}
                          onChange={(e) => setCompleteOtpInput(e.target.value.replace(/\D/g, ''))}
                          className="flex-1 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-center text-sm font-black font-mono tracking-widest outline-none focus:border-emerald-500"
                        />
                        <button
                          type="submit"
                          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-xl text-xs transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Complete</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>

              {/* Progress visual helper warnings */}
              <div className="bg-amber-50/50 dark:bg-amber-950/15 border border-amber-500/10 rounded-2xl p-4 text-xs text-slate-500 flex gap-2.5 items-start">
                <AlertTriangle className="w-5.5 h-5.5 text-[#FFB300] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200">Doorstep Safety Protocols (CBITC Standard):</span>
                  <p className="mt-0.5 leading-normal">
                    Always wear GEEPY branded safety shoe covers, disinfect tools before crossing the threshold, and wear a safety mask. Refrain from collecting unbilled tips, Ji.
                  </p>
                </div>
              </div>

              {/* Lead Refund System Card */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Issue with this Lead?</span>
                  <button 
                    type="button"
                    onClick={() => setShowRefundForm(!showRefundForm)}
                    className="text-xs text-red-500 hover:text-red-600 font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    <span>⚠️ {showRefundForm ? "Close Form" : "Request Lead Refund"}</span>
                  </button>
                </div>

                {showRefundForm && (
                  <form onSubmit={handleRefundSubmit} className="mt-3 p-4 bg-red-500/5 dark:bg-red-500/10 border border-red-500/20 rounded-2xl space-y-3">
                    <p className="text-[10px] text-slate-400">
                      Report wrong numbers, duplicate leads, or fake postings. Admins will review details and credit ₹{techProfile.leadCost || 120} back to your wallet.
                    </p>
                    
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Reason for refund request</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(["Wrong Number", "Duplicate Lead", "Fake Lead"] as const).map((r) => (
                          <button
                            type="button"
                            key={r}
                            onClick={() => setRefundReason(r)}
                            className={`py-1.5 px-1 rounded-lg text-[9px] font-bold border transition-all cursor-pointer ${
                              refundReason === r 
                                ? "bg-red-500 text-white border-red-500" 
                                : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-150 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-750"
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-slate-400 uppercase">Provide Evidence / Details *</label>
                      <textarea
                        required
                        placeholder="Explain the situation (e.g. 'Customer is saying wrong number and hung up immediately')"
                        value={refundEvidence}
                        onChange={(e) => setRefundEvidence(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-xl p-2 text-xs outline-none focus:border-red-500 min-h-[60px]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-500 hover:bg-red-600 text-white font-black py-2 rounded-xl text-xs transition-all shadow-md cursor-pointer"
                    >
                      Submit Refund Claim (₹{techProfile.leadCost || 120})
                    </button>
                  </form>
                )}
              </div>


            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-150 dark:border-slate-800 text-center space-y-3 shadow-sm">
              <span className="text-3xl block">🛋️</span>
              <h4 className="font-bold text-slate-900 dark:text-white">No active assigned repairs ongoing</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Set status to "Available" above. When customers book repairs, GEEPY's nearest AI network will ping you instantly with active timers!
              </p>
            </div>
          )}

          {/* RECHARTS PERFORMANCE DASHBOARDS */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Diagnostics Console</span>
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mt-0.5">Performance & Weekly Revenue Analytics</h3>
              </div>
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Chart 1: Earnings Area graph */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block flex items-center gap-1">
                  <DollarSign className="w-4 h-4 text-[#0F62FE]" /> Daily Earnings Flow (₹)
                </span>
                <div className="h-44 bg-slate-50 dark:bg-slate-950 rounded-2xl p-3 border border-slate-100 dark:border-slate-800">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={earningsData}>
                      <defs>
                        <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0F62FE" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#0F62FE" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#88888815" />
                      <XAxis dataKey="day" stroke="#888888" fontSize={10} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: "8px", color: "#fff", fontSize: "10px" }} />
                      <Area type="monotone" dataKey="amount" stroke="#0F62FE" strokeWidth={2} fillOpacity={1} fill="url(#colorAmt)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Category distribution bar */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400 block flex items-center gap-1">
                  <BarChart2 className="w-4 h-4 text-[#00C853]" /> Service Solved by Category
                </span>
                <div className="h-44 bg-slate-50 dark:bg-slate-950 rounded-2xl p-3 border border-slate-100 dark:border-slate-800">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryDistribution}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#88888815" />
                      <XAxis dataKey="name" stroke="#888888" fontSize={8} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: "8px", color: "#fff", fontSize: "10px" }} />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                        {categoryDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT PANEL: SUBSCRIPTIONS & WALLET RECHARGE (4/12 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* LEAD WALLET SCORE CARD */}
          <div className="bg-slate-950 text-white rounded-3xl p-5 border border-white/5 shadow-md space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0F62FE]/15 rounded-full blur-2xl" />
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <Wallet className="w-5 h-5 text-blue-400" />
                <h3 className="font-extrabold font-display uppercase text-xs tracking-wider">
                  Lead Wallet Balance
                </h3>
              </div>
              <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded font-extrabold tracking-tight">
                PRO ACTIVE
              </span>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 block font-bold uppercase leading-none">Wallet Amount Available</span>
              <span className="text-3xl font-black font-mono text-white mt-1 block">
                ₹{techProfile.walletBalance}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1.5 border-t border-white/5">
              <div>
                <span className="text-[9px] text-slate-400 block uppercase">Lead cost rate</span>
                <span className="text-xs font-bold text-slate-200">
                  {techProfile.leadCost === 0 ? "FREE Trial" : `₹${techProfile.leadCost} / Lead`}
                </span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 block uppercase">Current plan</span>
                <span className="text-xs font-bold text-[#FFB300]">
                  {techProfile.activePlan}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowRechargeModal(true)}
              className="w-full bg-[#0F62FE] hover:bg-blue-700 text-white text-center py-2.5 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              Recharge Lead Wallet + ₹
            </button>
          </div>

          {/* ACTIVE WALLET AUDIT LEDGERS */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-black font-display text-slate-950 dark:text-white uppercase tracking-wider">
              📜 Lead Wallet Ledger
            </h3>

            <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1 text-xs">
              {transactions.map((t, idx) => (
                <div key={idx} className="flex justify-between items-center pb-2.5 border-b border-slate-100 dark:border-slate-800/80">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{t.description}</p>
                    <span className="text-[9px] text-slate-400">{t.date}</span>
                  </div>
                  <span className={`font-mono font-bold shrink-0 ${t.type === "Credit" ? "text-emerald-500" : "text-red-500"}`}>
                    {t.type === "Credit" ? "+" : "-"}₹{t.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* SUBSCRIPTION plans store */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-sm font-black font-display text-slate-950 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FFB300] fill-[#FFB300]/20" /> Subscription Plans
              </h3>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                Unlock higher priorities, bid limits, and get massive discounts on customer doorstep leads!
              </p>
            </div>

            <div className="space-y-3">
              {SUBSCRIPTION_PLANS.map(plan => (
                <div
                  key={plan.name}
                  className={`p-3.5 rounded-2xl border transition-all text-xs relative overflow-hidden ${
                    techProfile.activePlan === plan.name
                      ? "border-emerald-500 bg-emerald-50/10 ring-1 ring-emerald-500/20"
                      : "border-slate-150 dark:border-slate-800/80 hover:border-slate-350"
                  }`}
                >
                  <div className="flex justify-between items-start font-bold">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-extrabold text-slate-900 dark:text-white leading-none">{plan.name}</span>
                        {plan.popular && (
                          <span className="text-[8px] bg-blue-500 text-white px-1.5 py-0.5 rounded uppercase font-black tracking-tight leading-none">
                            Best Value
                          </span>
                        )}
                        {techProfile.activePlan === plan.name && (
                          <span className="text-[8px] bg-emerald-500 text-white px-1.5 py-0.5 rounded uppercase font-black tracking-tight leading-none">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">{plan.leadsCount} • {plan.duration}</p>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-slate-900 dark:text-white font-black text-sm block">
                        ₹{plan.price}
                      </span>
                      <span className="text-[8px] text-slate-400 block uppercase leading-none font-bold mt-0.5">
                        {plan.costPerLead}
                      </span>
                    </div>
                  </div>

                  {techProfile.activePlan !== plan.name && (
                    <button
                      onClick={() => purchasePlan(plan.name)}
                      className="w-full bg-slate-100 hover:bg-[#0F62FE] hover:text-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-center py-2 rounded-xl text-[10px] font-bold mt-3 transition-all cursor-pointer"
                    >
                      Buy {plan.name} Plan ⚡
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* WALLET TOP-UP MODAL OVERLAY */}
      <AnimatePresence>
        {showRechargeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRechargeModal(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/10 z-10 p-6 space-y-5"
            >
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-1.5">
                  <Wallet className="w-5.5 h-5.5 text-emerald-500" />
                  <h4 className="text-base font-bold font-display text-slate-950 dark:text-white">
                    Recharge Lead Wallet, Ji!
                  </h4>
                </div>
                <button 
                  onClick={() => setShowRechargeModal(false)}
                  className="p-1 rounded-full text-slate-500 hover:bg-slate-150"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleWalletRechargeSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Select Recharge Amount (INR) *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["500", "1000", "2000"].map(amt => (
                      <button
                        type="button"
                        key={amt}
                        onClick={() => setWalletRechargeAmount(amt)}
                        className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all ${
                          walletRechargeAmount === amt 
                            ? "bg-emerald-500 text-white border-emerald-500" 
                            : "bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100"
                        }`}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Custom Payout Amount (₹) *</label>
                  <input
                    type="number"
                    required
                    min={100}
                    max={100000}
                    value={walletRechargeAmount}
                    onChange={(e) => setWalletRechargeAmount(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={rechargingState}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-500/10"
                >
                  {rechargingState ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Initiating UPI Gateway...</span>
                    </>
                  ) : (
                    `Recharge Wallet ₹${walletRechargeAmount}`
                  )}
                </button>
              </form>

              <div className="flex justify-center items-center gap-1.5 text-[8.5px] text-slate-400">
                <ShieldAlert className="w-3.5 h-3.5 text-emerald-500" />
                <span>Encrypted using Secure UPI Merchant Routing standard.</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
