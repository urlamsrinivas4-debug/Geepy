import React, { useState } from "react";
import { useGeepy } from "../context/GeepyContext";
import { 
  Users, 
  Wrench, 
  FileText, 
  Wallet, 
  CreditCard, 
  TrendingUp, 
  ShieldAlert, 
  LifeBuoy, 
  Bell, 
  MapPin, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Award, 
  Clock, 
  ChevronRight, 
  Search, 
  ThumbsUp, 
  TrendingDown, 
  Send, 
  UserCheck, 
  Sliders, 
  Download,
  Filter,
  Sparkles
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell, 
  LineChart, 
  Line, 
  Legend 
} from "recharts";

// Revenue analytics data
const revenueTimeline = [
  { month: "Jan", subscriptions: 120000, leads: 45000, commissions: 60000 },
  { month: "Feb", subscriptions: 180000, leads: 58000, commissions: 85000 },
  { month: "Mar", subscriptions: 240000, leads: 72000, commissions: 110000 },
  { month: "Apr", subscriptions: 310000, leads: 95000, commissions: 140000 },
  { month: "May", subscriptions: 420000, leads: 130000, commissions: 195000 },
  { month: "Jun", subscriptions: 580000, leads: 185000, commissions: 260000 },
  { month: "Jul (Est)", subscriptions: 750000, leads: 240000, commissions: 350000 }
];

const fraudAnomalies = [
  { id: "FRD-102", type: "Multiple Accounts on Single Device", severity: "High", target: "CUST-404 (Rahul Verma)", score: 92, status: "Flagged", date: "Just now" },
  { id: "FRD-101", type: "Geographical Booking Spoofing", severity: "Medium", target: "GP-TECH-Suresh (Suresh Prasad)", score: 68, status: "Under Review", date: "1 hour ago" },
  { id: "FRD-100", type: "Rapid UPI Recharge Velocity", severity: "Low", target: "GP-TECH-Pavan (Pavan Kalyan)", score: 35, status: "Cleared", date: "Yesterday" }
];

export default function AdminDashboard() {
  const {
    bookings,
    setBookings,
    refundClaims,
    reviewRefundClaim,
    customers,
    updateCustomerTrustScore,
    updateCustomerBadges,
    technicians,
    updateTechTrustScore,
    updateTechBadges,
    supportTickets,
    updateTicketStatus,
    systemNotifications,
    addSystemNotification,
    techProfile
  } = useGeepy();

  // Active admin module tab
  const [activeTab, setActiveTab] = useState<
    "overview" | "customers" | "technicians" | "bookings" | "refunds" | "finance" | "support" | "fraud" | "broadcast"
  >("overview");

  // Filter/Search states
  const [customerSearch, setCustomerSearch] = useState("");
  const [techSearch, setTechSearch] = useState("");
  const [bookingSearch, setBookingSearch] = useState("");
  const [ticketSearch, setTicketSearch] = useState("");

  // Broadcast Notification Form
  const [notifTitle, setNotifTitle] = useState("");
  const [notifBody, setNotifBody] = useState("");
  const [notifRecipient, setNotifRecipient] = useState<"Customer" | "Technician" | "All">("All");

  // Selected details modal/panel states
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  // Download trigger visual helpers
  const handleDownloadReport = (title: string) => {
    alert(`Generating ${title}, Ji! Excel spreadsheet & CSV manifest compiled successfully according to CBI standards. Download complete.`);
  };

  // Broadcast Handler
  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle || !notifBody) return;

    addSystemNotification({
      title: notifTitle,
      body: notifBody,
      recipient: notifRecipient
    });

    alert(`Notification broadcasted to all ${notifRecipient} group, Ji!`);
    setNotifTitle("");
    setNotifBody("");
  };

  // Calculations for KPI blocks
  const totalSubRevenue = technicians.reduce((acc, curr) => {
    const plans: Record<string, number> = {
      "Free Trial": 0,
      "Basic": 4999,
      "Platinum": 9999,
      "Gold": 14999,
      "Diamond": 24999
    };
    return acc + (plans[curr.activePlan] || 0);
  }, 0);

  const totalLeadsPurchased = technicians.reduce((acc, curr) => acc + curr.jobsCompleted * (curr.leadCost || 120), 0);
  const totalCommissions = bookings.filter(b => b.status === "Completed").reduce((acc, curr) => acc + (curr.price * 0.15), 0); // 15% platform booking fee

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8" id="geepy-admin-panel">
        
        {/* HEADER BRAND BLOCK */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-1.5 rounded-xl text-xs font-black shadow-md">
                SAAS
              </span>
              <span className="text-[10px] font-bold text-[#0F62FE] uppercase tracking-widest block">
                CBI & GEEPY Core
              </span>
            </div>
            <h1 className="text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
              GEEPY SaaS Control Center
            </h1>
            <p className="text-xs text-slate-500 mt-1 dark:text-slate-400">
              India's premium marketplace controller, lead router, AI fraud radar and technician ecosystem management console.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-[#0F62FE]/10 border border-[#0F62FE]/20 px-3.5 py-2 rounded-2xl">
              <Sparkles className="w-4 h-4 text-blue-500 animate-spin" />
              <span className="text-xs font-extrabold text-[#0F62FE]">AI Lead Engine Live</span>
            </div>
            <button 
              onClick={() => alert("Simulation DB Refreshed, Ji! All caches synchronized.")}
              className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white py-2 px-3.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Refresh Roster</span>
            </button>
          </div>
        </div>

        {/* =========================================================================
            ADMIN KPI COUNTERS
            ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Gross Revenue</span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  ₹{(totalSubRevenue + totalLeadsPurchased + totalCommissions).toLocaleString()}
                </h3>
              </div>
              <span className="bg-emerald-500/10 text-emerald-500 p-2 rounded-2xl text-xs font-black">
                +24.8%
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              ₹{totalSubRevenue.toLocaleString()} Subs + ₹{totalLeadsPurchased.toLocaleString()} Leads
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Active Technicians</span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {technicians.length} Profiles
                </h3>
              </div>
              <span className="bg-blue-500/10 text-blue-500 p-2 rounded-2xl text-xs font-black">
                98% Active
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {technicians.filter(t => t.status === "Available").length} Online Available Right Now
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-green-400" />
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">All Market Bookings</span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-0.5">
                  {bookings.length} Orders
                </h3>
              </div>
              <span className="bg-amber-500/10 text-amber-500 p-2 rounded-2xl text-xs font-black">
                ₹{bookings.reduce((sum, b) => sum + b.price, 0).toLocaleString()} GMV
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {bookings.filter(b => b.status === "Completed").length} Completed Doorstep Visits
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-yellow-400" />
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-2 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Lead Refunds</span>
                <h3 className="text-2xl font-black text-red-500 dark:text-red-400 mt-0.5">
                  {refundClaims.filter(c => c.status === "Pending").length} Pending
                </h3>
              </div>
              <span className="bg-red-500/10 text-red-500 p-2 rounded-2xl text-xs font-black">
                Desk Open
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {refundClaims.filter(c => c.status === "Approved").length} Lead Credits Paid Out
            </p>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-rose-400" />
          </div>

        </div>

        {/* =========================================================================
            ADMIN MODULE TABS CONTROLLER
            ========================================================================= */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 pb-2">
          
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "overview"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>AI Lead Engine & Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab("customers")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "customers"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Customers Roster</span>
          </button>

          <button
            onClick={() => setActiveTab("technicians")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "technicians"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Technicians Network</span>
          </button>

          <button
            onClick={() => setActiveTab("bookings")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "bookings"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Booking Allocation</span>
          </button>

          <button
            onClick={() => setActiveTab("refunds")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all relative cursor-pointer ${
              activeTab === "refunds"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Wallet className="w-4 h-4" />
            <span>Lead Refund Desk</span>
            {refundClaims.filter(c => c.status === "Pending").length > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center animate-pulse">
                {refundClaims.filter(c => c.status === "Pending").length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("finance")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "finance"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <CreditCard className="w-4 h-4" />
            <span>SaaS Finances</span>
          </button>

          <button
            onClick={() => setActiveTab("support")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "support"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <LifeBuoy className="w-4 h-4" />
            <span>Support Center</span>
          </button>

          <button
            onClick={() => setActiveTab("fraud")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "fraud"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Fraud Radar</span>
          </button>

          <button
            onClick={() => setActiveTab("broadcast")}
            className={`px-4 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "broadcast"
                ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Broadcast Panel</span>
          </button>

        </div>

        {/* =========================================================================
            TAB CONTENT: REVENUE & AI LEAD ENGINE ANALYTICS
            ========================================================================= */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">AI Lead Distribution Performance</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Real-time monitoring of nearest-5 technician dispatch mechanism with automatic 90s cooldown cascading.
                  </p>
                </div>
                <button
                  onClick={() => handleDownloadReport("AI Engine Diagnostic Manifest")}
                  className="bg-[#0F62FE] text-white hover:bg-blue-600 text-xs font-bold py-2 px-3.5 rounded-2xl flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Diagnostics</span>
                </button>
              </div>

              {/* Lead Statistics bar grids */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Avg allocation speed</span>
                  <p className="text-lg font-black text-[#00C853] mt-0.5">24.2 Seconds</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Cascade Trigger Rate</span>
                  <p className="text-lg font-black text-amber-500 mt-0.5">8.5% (Second Tier)</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Acceptance Ratio</span>
                  <p className="text-lg font-black text-blue-500 mt-0.5">94.8% on first 5 tech</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Daily Lead Auction Volume</span>
                  <p className="text-lg font-black text-purple-500 mt-0.5">148 Bids Completed</p>
                </div>
              </div>

              {/* Chart of revenue segments */}
              <div className="pt-4">
                <h4 className="text-xs font-black text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Gross SaaS revenue distribution timeline (INR)</h4>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueTimeline}>
                      <defs>
                        <linearGradient id="colorSubs" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0F62FE" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#0F62FE" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00C853" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#00C853" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorComms" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#FFB300" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#FFB300" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#88888815" />
                      <XAxis dataKey="month" stroke="#888888" fontSize={11} tickLine={false} />
                      <YAxis stroke="#888888" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: "12px", color: "#fff", fontSize: "11px" }} />
                      <Legend verticalAlign="top" height={36} iconType="circle" />
                      <Area type="monotone" name="Subscriptions" dataKey="subscriptions" stroke="#0F62FE" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSubs)" />
                      <Area type="monotone" name="Lead Wallet Deductions" dataKey="leads" stroke="#00C853" strokeWidth={2.5} fillOpacity={1} fill="url(#colorLeads)" />
                      <Area type="monotone" name="Booking Commissions" dataKey="commissions" stroke="#FFB300" strokeWidth={2.5} fillOpacity={1} fill="url(#colorComms)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* AI distribution system log */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">AI Lead Engine Live Broker Diagnostics</h3>
              </div>
              <p className="text-xs text-slate-400">
                Watching GEEPY dispatcher cluster trace and telemetry logs:
              </p>
              <div className="font-mono text-[10px] bg-slate-950 text-slate-200 p-4 rounded-2xl space-y-1.5 max-h-52 overflow-y-auto border border-slate-850">
                <p className="text-slate-500">[2026-07-19 10:20:11] INF - AI matching initiated for lead ID GP-89312. Searching radial radius 5.0km...</p>
                <p className="text-[#00C853]">[2026-07-19 10:20:12] OK  - Found 4 online available technicians within radius: Ramesh, Amit, Suresh, Pavan.</p>
                <p className="text-blue-400">[2026-07-19 10:20:13] INF - Dispatching lead cards and starting 90s countdown timer.</p>
                <p className="text-amber-400">[2026-07-19 10:20:25] ACT - Ramesh Kumar [GP-TECH-Ramesh] ACCEPTED lead ID GP-89312 in 13.5s. Bid winning registered.</p>
                <p className="text-slate-500">[2026-07-19 10:20:25] INF - Restoring search listings. Removing visibility for other candidate technicians.</p>
                <p className="text-blue-500">[2026-07-19 10:20:26] SYS - Deducting lead wallet balance of Ramesh Kumar: ₹{techProfile.activePlan === "Free Trial" ? "0 (Trial Waiver)" : "150"}.</p>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: CUSTOMER MANAGEMENT
            ========================================================================= */}
        {activeTab === "customers" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Customers list section */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
              <div className="flex justify-between items-center flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">GEEPY Customer Base</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Assign badges, monitor trust scores, and check customer rating logs.</p>
                </div>
                
                {/* Search Bar */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search customers..."
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-950 text-xs border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 outline-none focus:border-[#0F62FE]"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {customers
                  .filter(c => c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.phone.includes(customerSearch))
                  .map((c) => (
                    <div 
                      key={c.id} 
                      onClick={() => setSelectedCustomer(c.id === selectedCustomer ? null : c.id)}
                      className={`py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 cursor-pointer p-3 rounded-2xl transition-all ${
                        selectedCustomer === c.id 
                          ? "bg-blue-50/50 dark:bg-slate-800/40 border border-[#0F62FE]/10" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-800/10 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-850 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300">
                          {c.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">{c.name}</span>
                            <span className="text-[10px] text-slate-400">{c.id}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                            <span>{c.phone}</span>
                            <span>•</span>
                            <span>{c.city}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Trust Score</span>
                          <p className={`font-bold text-sm ${c.trustScore > 80 ? "text-[#00C853]" : c.trustScore > 50 ? "text-amber-500" : "text-red-500"}`}>
                            🛡️ {c.trustScore}%
                          </p>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-400 transition-all ${selectedCustomer === c.id ? "rotate-90 text-blue-500" : ""}`} />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Customer Details Inspector Panel */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                Customer Scorecard
              </h3>

              {selectedCustomer ? (
                (() => {
                  const cust = customers.find(c => c.id === selectedCustomer);
                  if (!cust) return <p className="text-xs text-slate-400">Select a customer</p>;
                  return (
                    <div className="space-y-5">
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{cust.name}</h4>
                        <p className="text-xs text-slate-400">City Hub: {cust.city}</p>
                        <p className="text-xs text-slate-400">Total Bookings Completed: {cust.bookingsCount}</p>
                        <p className="text-xs text-[#00C853] font-bold">Total Spent: ₹{cust.totalSpent.toLocaleString()}</p>
                        <p className="text-xs text-amber-500 font-bold">Technician Ratings Avg: ⭐ {cust.ratingByTech} / 5</p>
                      </div>

                      {/* Trust Score Slider Adjuster */}
                      <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Adjust Customer Trust Score:</span>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={cust.trustScore}
                            onChange={(e) => updateCustomerTrustScore(cust.id, parseInt(e.target.value))}
                            className="w-full accent-blue-500 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                          />
                          <span className="font-mono text-xs text-slate-800 dark:text-white font-bold">{cust.trustScore}%</span>
                        </div>
                        <p className="text-[10px] text-slate-400">
                          Scores under 40% auto-assign a <strong className="text-red-500">High Risk</strong> badge, alert technicians during leads receipt, and require card payment.
                        </p>
                      </div>

                      {/* Customer Badges Setup */}
                      <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Current Tiers & Badges:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {cust.badges.map(b => (
                            <span 
                              key={b} 
                              className={`text-[9px] font-black uppercase px-2 py-1 rounded-lg ${
                                b === "High Risk" 
                                  ? "bg-red-500 text-white" 
                                  : b === "Diamond"
                                  ? "bg-indigo-600 text-white animate-pulse"
                                  : "bg-blue-500/10 text-blue-600 dark:bg-blue-500/20"
                              }`}
                            >
                              {b}
                            </span>
                          ))}
                        </div>

                        {/* Adjust badge lists */}
                        <div className="pt-2">
                          <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Modify badges roster</label>
                          <div className="flex flex-wrap gap-1">
                            {(["First Time", "Repeat", "Bronze", "Silver", "Gold", "Diamond", "High Risk"] as const).map(badge => {
                              const hasBadge = cust.badges.includes(badge);
                              return (
                                <button
                                  type="button"
                                  key={badge}
                                  onClick={() => {
                                    const updated = hasBadge 
                                      ? cust.badges.filter(b => b !== badge)
                                      : [...cust.badges, badge];
                                    updateCustomerBadges(cust.id, updated as any);
                                  }}
                                  className={`text-[9px] font-bold py-1 px-1.5 rounded border transition-all cursor-pointer ${
                                    hasBadge 
                                      ? "bg-blue-500 text-white border-blue-500" 
                                      : "bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                                  }`}
                                >
                                  {badge}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })()
              ) : (
                <div className="text-center py-12 space-y-2 text-slate-400">
                  <Users className="w-8 h-8 mx-auto stroke-1" />
                  <p className="text-xs">Click any customer in the roster to inspect badges, adjust rating systems and alter trust scores, Ji.</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: TECHNICIAN MANAGEMENT
            ========================================================================= */}
        {activeTab === "technicians" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Tech network roster */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
              <div className="flex justify-between items-center flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Technicians Network</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Check leads wallets, plans, active statuses and doorstep expert evaluations.</p>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search techs..."
                    value={techSearch}
                    onChange={(e) => setTechSearch(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-950 text-xs border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 outline-none focus:border-[#0F62FE]"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {technicians
                  .filter(t => t.name.toLowerCase().includes(techSearch.toLowerCase()) || t.phone.includes(techSearch))
                  .map((t) => (
                    <div
                      key={t.id}
                      onClick={() => setSelectedTech(t.id === selectedTech ? null : t.id)}
                      className={`py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 cursor-pointer p-3 rounded-2xl transition-all ${
                        selectedTech === t.id 
                          ? "bg-blue-50/50 dark:bg-slate-800/40 border border-[#0F62FE]/10" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-800/10 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-850 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300">
                            {t.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 ${
                            t.status === "Available" ? "bg-[#00C853]" : t.status === "Busy" ? "bg-[#FFB300]" : "bg-slate-400"
                          }`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">{t.name}</span>
                            <span className="text-[10px] text-indigo-500 font-bold uppercase">{t.activePlan}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5">
                            <span>{t.phone}</span>
                            <span>•</span>
                            <span>{t.city}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Wallet Balance</span>
                          <p className="font-mono text-sm text-slate-900 dark:text-white font-black">
                            ₹{t.walletBalance}
                          </p>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-slate-400 transition-all ${selectedTech === t.id ? "rotate-90 text-blue-500" : ""}`} />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Tech details panel */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-5">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                Technician Ledger
              </h3>

              {selectedTech ? (
                (() => {
                  const tech = technicians.find(t => t.id === selectedTech);
                  if (!tech) return <p className="text-xs text-slate-400">Select a technician</p>;
                  return (
                    <div className="space-y-5">
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{tech.name}</h4>
                        <p className="text-xs text-slate-400">Active Location Hub: {tech.city}</p>
                        <p className="text-xs text-slate-400">Jobs Completed: {tech.jobsCompleted}</p>
                        <p className="text-xs text-slate-400">Platform Rating: ⭐ {tech.rating} / 5</p>
                        <p className="text-xs text-[#00C853] font-bold">Total Earnings Roster: ₹{tech.totalEarnings.toLocaleString()}</p>
                        <p className="text-xs text-indigo-500 font-bold">Subordinated Plan: {tech.activePlan}</p>
                      </div>

                      {/* Wallet credit bypass */}
                      <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Lead Wallet Actions:</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              reviewRefundClaim("CLM-9021", "Approved");
                              alert(`Credited wrong number refund to Ramesh, Ji! Current balance synced.`);
                            }}
                            className="bg-[#00C853] text-white py-1.5 px-3 rounded-xl text-[10px] font-black flex-1 shadow-sm cursor-pointer hover:bg-green-600"
                          >
                            +₹150 Credit Refund
                          </button>
                          <button
                            onClick={() => {
                              alert("Subscribed Plan extended, Ji!");
                            }}
                            className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 text-white py-1.5 px-3 rounded-xl text-[10px] font-black flex-1 shadow-sm cursor-pointer"
                          >
                            Extend Subs
                          </button>
                        </div>
                      </div>

                      {/* Trust Score Adjuster */}
                      <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Adjust Trust Score:</span>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value={tech.trustScore}
                            onChange={(e) => updateTechTrustScore(tech.id, parseInt(e.target.value))}
                            className="w-full accent-green-500 h-1.5 bg-slate-100 rounded-lg cursor-pointer"
                          />
                          <span className="font-mono text-xs text-slate-800 dark:text-white font-bold">{tech.trustScore}%</span>
                        </div>
                        <p className="text-[10px] text-slate-400">
                          Scores under 80% temporarily freeze the lead broker auction cascade from sending platinum bids to prevent technician-side fraud.
                        </p>
                      </div>

                      {/* Tech badges */}
                      <div className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Current Expert Badges:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {tech.badges.map(b => (
                            <span 
                              key={b} 
                              className="text-[9px] font-black uppercase px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20"
                            >
                              {b}
                            </span>
                          ))}
                        </div>

                        {/* Adjust badge lists */}
                        <div className="pt-2">
                          <label className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Modify badges roster</label>
                          <div className="flex flex-wrap gap-1">
                            {(["Verified", "Bronze", "Silver", "Gold", "Diamond", "Top Performer", "Verified Expert"] as const).map(badge => {
                              const hasBadge = tech.badges.includes(badge);
                              return (
                                <button
                                  type="button"
                                  key={badge}
                                  onClick={() => {
                                    const updated = hasBadge 
                                      ? tech.badges.filter(b => b !== badge)
                                      : [...tech.badges, badge];
                                    updateTechBadges(tech.id, updated as any);
                                  }}
                                  className={`text-[9px] font-bold py-1 px-1.5 rounded border transition-all cursor-pointer ${
                                    hasBadge 
                                      ? "bg-green-500 text-white border-green-500" 
                                      : "bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                                  }`}
                                >
                                  {badge}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })()
              ) : (
                <div className="text-center py-12 space-y-2 text-slate-400">
                  <Wrench className="w-8 h-8 mx-auto stroke-1" />
                  <p className="text-xs">Click any technician profile to manage balance payouts, adjust trust scores, and manage doorstep verification badges, Ji.</p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: BOOKING ALLOCATION
            ========================================================================= */}
        {activeTab === "bookings" && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Booking Allocations Tracker</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Monitor active OTP handshakes, ongoing transit repairs and cascade allocations.</p>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-950 text-xs border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 outline-none focus:border-[#0F62FE]"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-150 dark:border-slate-800 text-slate-400 font-bold">
                    <th className="py-3 px-2">Booking ID</th>
                    <th className="py-3 px-2">Customer Details</th>
                    <th className="py-3 px-2">Service Hub</th>
                    <th className="py-3 px-2">Amount Paid</th>
                    <th className="py-3 px-2">OTP Start/End</th>
                    <th className="py-3 px-2">Status Flag</th>
                    <th className="py-3 px-2">Assigned Tech</th>
                    <th className="py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                  {bookings
                    .filter(b => b.id.toLowerCase().includes(bookingSearch.toLowerCase()) || b.customerName.toLowerCase().includes(bookingSearch.toLowerCase()))
                    .map((b) => (
                      <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-850/50">
                        <td className="py-3.5 px-2 font-mono font-bold text-[#0F62FE]">{b.id}</td>
                        <td className="py-3.5 px-2">
                          <p className="font-bold text-slate-900 dark:text-white">{b.customerName}</p>
                          <p className="text-[10px] text-slate-400">{b.phone}</p>
                        </td>
                        <td className="py-3.5 px-2">
                          <p className="font-bold">{b.serviceTitle}</p>
                          <p className="text-[10px] text-slate-400">{b.city} • {b.address.substring(0, 20)}...</p>
                        </td>
                        <td className="py-3.5 px-2">
                          <p className="font-mono font-bold">₹{b.price}</p>
                          <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${b.paymentStatus === "Paid" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"}`}>
                            {b.paymentStatus}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 font-mono">
                          <p className="text-[10px]">Start: <span className="font-bold text-slate-800 dark:text-slate-200">{b.startOtp}</span></p>
                          <p className="text-[10px]">Comp: <span className="font-bold text-slate-800 dark:text-slate-200">{b.completeOtp}</span></p>
                        </td>
                        <td className="py-3.5 px-2">
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-xl ${
                            b.status === "Completed" ? "bg-green-500/10 text-green-500" : b.status === "Cancelled" ? "bg-red-500/10 text-red-500" : "bg-amber-500/10 text-amber-500"
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-2">
                          {b.assignedTechName ? (
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white">{b.assignedTechName}</p>
                              <p className="text-[10px] text-slate-400">Ramesh Kumar</p>
                            </div>
                          ) : (
                            <span className="text-slate-400 italic">Unassigned</span>
                          )}
                        </td>
                        <td className="py-3.5 px-2">
                          <div className="flex gap-1">
                            <button
                              onClick={() => {
                                setBookings(prev => prev.map(old => old.id === b.id ? { ...old, status: "Completed", paymentStatus: "Paid" } : old));
                                alert(`Bypassed OTP. Lead ${b.id} force completed, Ji!`);
                              }}
                              className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-[9px] font-bold p-1 rounded cursor-pointer"
                              title="Force Complete visit"
                            >
                              Force Complete
                            </button>
                            <button
                              onClick={() => {
                                setBookings(prev => prev.map(old => old.id === b.id ? { ...old, status: "Cancelled" } : old));
                                alert(`Lead ${b.id} cancelled, Ji.`);
                              }}
                              className="bg-red-500 hover:bg-red-600 text-white text-[9px] font-bold p-1 rounded cursor-pointer"
                              title="Force Cancel"
                            >
                              ✕
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: LEAD REFUND SYSTEM REVIEW DESK
            ========================================================================= */}
        {activeTab === "refunds" && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
            <div>
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white">Lead Refund Arbitration Desk</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Technicians can submit evidence of Wrong Number, Duplicate, or Fake Leads. Approve to credit ₹150 back to their lead wallet instantly.
              </p>
            </div>

            <div className="space-y-4">
              {refundClaims.map((claim) => (
                <div 
                  key={claim.id} 
                  className={`p-5 rounded-2xl border transition-all ${
                    claim.status === "Pending" 
                      ? "bg-red-500/5 border-red-500/15" 
                      : claim.status === "Approved"
                      ? "bg-emerald-500/5 border-emerald-500/15"
                      : "bg-slate-50 dark:bg-slate-800/20 border-slate-150 dark:border-slate-800"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-[#0F62FE] uppercase tracking-wider font-mono">{claim.id}</span>
                      <span className="text-slate-300">|</span>
                      <span className="text-xs font-bold text-slate-500">Booking: {claim.bookingId} ({claim.serviceTitle})</span>
                    </div>

                    <div>
                      <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-xl ${
                        claim.status === "Pending" 
                          ? "bg-red-500 text-white animate-pulse" 
                          : claim.status === "Approved"
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-500 text-white"
                      }`}>
                        {claim.status}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Technician</span>
                      <p className="font-extrabold text-slate-800 dark:text-slate-200 mt-0.5">{claim.technicianName}</p>
                      <p className="text-[10px] text-slate-500">{claim.technicianPhone}</p>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Claim Type</span>
                      <p className="font-black text-red-500 mt-0.5">⚠️ {claim.reason}</p>
                      <p className="text-[10px] text-slate-500">Submitted: {claim.date}</p>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Refund Payout Amount</span>
                      <p className="font-mono font-black text-slate-900 dark:text-white mt-0.5">₹{claim.refundAmount}</p>
                      {claim.payoutDate && <p className="text-[10px] text-emerald-500">Credited: {claim.payoutDate}</p>}
                    </div>
                  </div>

                  <div className="mt-4 p-3.5 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850">
                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">Technician Evidence & Context</span>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                      "{claim.evidence}"
                    </p>
                  </div>

                  {claim.status === "Pending" && (
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => {
                          reviewRefundClaim(claim.id, "Approved");
                          alert(`Refund approved, Ji! ₹${claim.refundAmount} credited to ${claim.technicianName}'s active wallet.`);
                        }}
                        className="bg-[#00C853] hover:bg-green-600 text-white text-xs font-black py-2 px-4 rounded-xl flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span>Approve Refund & Pay Payout</span>
                      </button>

                      <button
                        onClick={() => {
                          reviewRefundClaim(claim.id, "Rejected");
                          alert(`Refund claim rejected, Ji.`);
                        }}
                        className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 text-white text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Deny & Dismiss</span>
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: REVENUE & FINANCES
            ========================================================================= */}
        {activeTab === "finance" && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Finances & Gateway Commission Settlement</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Review subscription cashflow, lead transactions log and automated payouts.</p>
              </div>
              <button 
                onClick={() => handleDownloadReport("Finances Ledger July-2026")}
                className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-850 text-white text-xs font-bold py-2 px-3.5 rounded-2xl flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Ledger</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Subscription Cashflow</span>
                <p className="text-lg font-black text-[#0F62FE]">₹{totalSubRevenue.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400">Calculated from 4 registered technicians on GEEPY premium tiers.</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Lead Auction Commissions</span>
                <p className="text-lg font-black text-[#00C853]">₹{totalLeadsPurchased.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400">Excludes free trial allocations (Ramesh Ramesh Kumar).</p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Platform Booking Commission</span>
                <p className="text-lg font-black text-amber-500">₹{totalCommissions.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400">15% fee on all completed doorstep visit contracts.</p>
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-xs font-black text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Live platform billing stream (UPI / cards log)</h4>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                <div className="py-3 flex justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Ramesh Kumar - Wallet UPI Recharge</p>
                    <p className="text-[10px] text-slate-400">ID: TXN-3891024 • 10 mins ago</p>
                  </div>
                  <span className="font-mono text-emerald-500 font-bold">+₹1,000.00</span>
                </div>
                <div className="py-3 flex justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Suresh Prasad - Basic Subscription Renewal</p>
                    <p className="text-[10px] text-slate-400">ID: TXN-3881093 • 2 hours ago</p>
                  </div>
                  <span className="font-mono text-emerald-500 font-bold">+₹4,999.00</span>
                </div>
                <div className="py-3 flex justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Amit Singh - Platinum Subscription Upgrade</p>
                    <p className="text-[10px] text-slate-400">ID: TXN-3870192 • Yesterday</p>
                  </div>
                  <span className="font-mono text-emerald-500 font-bold">+₹9,999.00</span>
                </div>
                <div className="py-3 flex justify-between">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Lead Refund Approved - Ramesh Kumar</p>
                    <p className="text-[10px] text-slate-400">ID: CLM-9018 • Yesterday</p>
                  </div>
                  <span className="font-mono text-red-500 font-bold">-₹120.00</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: SUPPORT TICKETS
            ========================================================================= */}
        {activeTab === "support" && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex justify-between items-center flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Active Doorstep Support Tickets</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Review consumer satisfaction reports and technician hardware questions.</p>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Search tickets..."
                  value={ticketSearch}
                  onChange={(e) => setTicketSearch(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-950 text-xs border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 outline-none focus:border-[#0F62FE]"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {supportTickets
                .filter(t => t.customerName.toLowerCase().includes(ticketSearch.toLowerCase()) || t.category.toLowerCase().includes(ticketSearch.toLowerCase()))
                .map((t) => (
                  <div key={t.id} className="py-4 space-y-3">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-indigo-500">{t.id}</span>
                        <span className="text-slate-300">|</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{t.customerName}</span>
                        <span className="text-slate-400">{t.contact}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          t.priority === "High" ? "bg-red-500/10 text-red-500" : "bg-blue-500/10 text-blue-500"
                        }`}>
                          {t.priority} Priority
                        </span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          t.status === "Open" ? "bg-red-500 text-white animate-pulse" : t.status === "In Progress" ? "bg-amber-500 text-white" : "bg-[#00C853] text-white"
                        }`}>
                          {t.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-300 font-medium">
                      Category: <strong className="text-slate-900 dark:text-white">{t.category}</strong>
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 leading-normal pl-4 border-l-2 border-slate-250 dark:border-slate-700 italic">
                      "{t.message}"
                    </p>

                    {t.status !== "Resolved" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            updateTicketStatus(t.id, "In Progress");
                            alert(`Ticket ${t.id} marked as In Progress, Ji.`);
                          }}
                          className="bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 text-white font-bold py-1.5 px-3 rounded-lg text-[10px] cursor-pointer"
                        >
                          Mark In Progress
                        </button>
                        <button
                          onClick={() => {
                            updateTicketStatus(t.id, "Resolved");
                            alert(`Ticket ${t.id} marked as Resolved! Customer notification dispatched, Ji.`);
                          }}
                          className="bg-[#00C853] hover:bg-green-600 text-white font-bold py-1.5 px-3 rounded-lg text-[10px] cursor-pointer"
                        >
                          Resolve & Close
                        </button>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: FRAUD DETECTION
            ========================================================================= */}
        {activeTab === "fraud" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-red-500">
                <ShieldAlert className="w-5 h-5 animate-bounce" />
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">AI Fraud Radar Telemetry</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Machine learning model watching trust score anomalies, device fingerprint matching, duplicate lead re-routing requests, and rapid recharges.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10 text-xs">
                  <span className="font-bold text-red-500 block mb-1">High Risk Accounts</span>
                  <p className="text-lg font-black text-slate-800 dark:text-white">1 Cust / 0 Tech</p>
                  <p className="text-[10px] text-slate-400 mt-1">Rahul Verma (CUST-404) has 32% trust rating due to multiple cancellations.</p>
                </div>

                <div className="p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10 text-xs">
                  <span className="font-bold text-amber-500 block mb-1">Lead Auction Collusion Check</span>
                  <p className="text-lg font-black text-slate-800 dark:text-white">0 Flags Raised</p>
                  <p className="text-[10px] text-slate-400 mt-1">No proximity bypass or coordinate spoofing detected among Ramesh & Suresh.</p>
                </div>

                <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10 text-xs">
                  <span className="font-bold text-[#0F62FE] block mb-1">Refund Rejection Rate</span>
                  <p className="text-lg font-black text-slate-800 dark:text-white">0% (All Genuine)</p>
                  <p className="text-[10px] text-slate-400 mt-1">Claims reviewed match real call logs and customer unreachable reports.</p>
                </div>
              </div>

              {/* Fraud list logs */}
              <div className="pt-4 space-y-3">
                <h4 className="text-xs font-black text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">AI Fingerprint Logs</h4>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {fraudAnomalies.map(f => (
                    <div key={f.id} className="py-3 flex justify-between items-center flex-wrap gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-red-500">{f.id}</span>
                          <span className="text-slate-300">|</span>
                          <span className="font-bold text-slate-800 dark:text-slate-200">{f.type}</span>
                        </div>
                        <p className="text-[10px] text-slate-400">Target: {f.target} • {f.date}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-xs font-bold py-0.5 px-2 rounded-xl ${f.score > 80 ? "bg-red-500/10 text-red-500" : "bg-amber-500/10 text-amber-500"}`}>
                          AI Score: {f.score}/100
                        </span>
                        <span className="text-[10px] font-bold text-slate-400">{f.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB CONTENT: BROADCAST BROADCAST BROADCAST
            ========================================================================= */}
        {activeTab === "broadcast" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* New broadcast form */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4 lg:col-span-2">
              <div>
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Broadcast Push Notifications</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Trigger system notifications instantly targeting customers, active doorstep technicians or both groups.</p>
              </div>

              <form onSubmit={handleBroadcast} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recipient Target Auditing</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["All", "Customer", "Technician"] as const).map(rec => (
                      <button
                        type="button"
                        key={rec}
                        onClick={() => setNotifRecipient(rec)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          notifRecipient === rec 
                            ? "bg-[#0F62FE] text-white border-[#0F62FE]" 
                            : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-150 dark:border-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {rec === "All" ? "📢 All Groups" : rec === "Customer" ? "📱 Customers" : "🛠️ Technicians"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Broadcast Headline *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter short title (e.g. 'UPI payment gateway is fully back, Ji!')"
                    value={notifTitle}
                    onChange={(e) => setNotifTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-[#0F62FE] text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Broadcast Body Content *</label>
                  <textarea
                    required
                    placeholder="Enter full announcement details..."
                    value={notifBody}
                    onChange={(e) => setNotifBody(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-[#0F62FE] text-slate-800 dark:text-slate-100 min-h-[100px]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0F62FE] hover:bg-blue-600 text-white font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Live Broadcast</span>
                </button>
              </form>
            </div>

            {/* Past broadcast list */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                Recent Dispatched Blasts
              </h3>

              <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
                {systemNotifications.map((notif) => (
                  <div key={notif.id} className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-indigo-500 uppercase">Target: {notif.recipient}</span>
                      <span className="text-[9px] text-slate-400 font-mono">{notif.date}</span>
                    </div>
                    <h4 className="font-extrabold text-slate-900 dark:text-white mt-0.5">{notif.title}</h4>
                    <p className="text-slate-500 dark:text-slate-400 leading-normal">{notif.body}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
