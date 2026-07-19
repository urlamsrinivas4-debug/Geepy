import React, { useState, useEffect } from "react";
import { Shield, BookOpen, Scale, Award, Heart, Mail, MessageSquare, Phone, MapPin, Search, ChevronDown, Check, Sparkles } from "lucide-react";
import { useGeepy } from "../context/GeepyContext";

interface CompanyInfoHubProps {
  initialTab?: "privacy" | "terms" | "refund" | "about" | "contact" | "blog" | "faq";
  onClose?: () => void;
}

export default function CompanyInfoHub({ initialTab = "privacy", onClose }: CompanyInfoHubProps) {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms" | "refund" | "about" | "contact" | "blog" | "faq">(initialTab);

  // Sync state if initialTab prop changes
  useEffect(() => {
    setActiveTab(initialTab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [initialTab]);

  // Contact form state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // FAQ search and accordion state
  const [faqSearch, setFaqSearch] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Blog list read active post state
  const [activePostId, setActivePostId] = useState<number | null>(null);

  const { createSupportTicket } = useGeepy();

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactMessage) return;

    createSupportTicket({
      customerName: contactName,
      contact: contactPhone || contactEmail || "+91 Contact Info",
      category: "Contact Hub Inquiry",
      message: contactMessage,
      priority: "Medium"
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setContactName("");
      setContactEmail("");
      setContactPhone("");
      setContactMessage("");
    }, 4000);
  };

  const FAQS = [
    {
      q: "What is the GEEPY AI Lead Dispatch System?",
      a: "GEEPY's AI Dispatch matches nearby available technicians (within 5-15km) instantly using real-time coordinates. The nearest 5 technicians receive the lead bid card with a 90-second acceptance timer. The first technician to click accept gets the lead, and other technicians immediately lose visibility of the lead, keeping lead quality incredibly high and avoiding duplicate calls, Ji."
    },
    {
      q: "How does the Lead Refund Policy work for GEEPY Technicians?",
      a: "We guarantee honest lead values. If a technician purchases a lead but discovers the customer provided a wrong number, it is a duplicate booking, or is a fake address, they can submit an instant refund request right from their GEEPY Technician App with evidence. Our GEEPY Admin reviews reports hourly and approves wallet credits immediately, Ji."
    },
    {
      q: "What measures protect customer safety in GEEPY?",
      a: "Customer safety is our absolute priority. All technicians on GEEPY undergo CBI (Central Bureau of Inspection) background verification, professional training, and wear GEEPY certified safety shoe covers at your doorstep. Customers can view active real-time tracking, trust scores, and dynamic warranty cards right inside their Customer Portal."
    },
    {
      q: "Does GEEPY charge a commission on doorstep repairs?",
      a: "Yes, GEEPY charges a standard 15% platform commission on completed doorstep services, which is billed transparently inside the invoice system. Subscription plans (Basic, Gold, Platinum) waive various lead costs for our technicians, creating a highly cooperative, flexible marketplace."
    },
    {
      q: "What cities does GEEPY service?",
      a: "Currently, GEEPY provides premium doorstep AC repair, plumbing, and electrical services across Bengaluru, Delhi NCR, Mumbai, Hyderabad, and Pune. We are rapidly expanding our AI technician dispatch network to Chennai and Kolkata, Ji."
    }
  ];

  const BLOG_POSTS = [
    {
      id: 1,
      title: "How Monsoon Humidity Spikes Damage Indian Split AC Compressors",
      summary: "Monsoon humidity in Mumbai, Chennai, and Delhi causes severe condensation leaks and compressor rust. Learn how GEEPY's audit checks save over ₹4,500.",
      content: `The Indian monsoon season brings immense relief from scorching summer temperatures, but it also spikes indoor humidity levels above 85%. This heavy moisture load causes split AC systems to work twice as hard to dehumidify indoor air, placing massive thermal stress on the copper condenser coils and compressor unit.

Why Coils Corrode:
High moisture combined with atmospheric sulfur (common in urban Indian cities) creates acidic condensation on condenser coils. This causes micro-perforations, leading to slow gas leaks and catastrophic compressor failures.

Precautionary Steps:
1. Conduct a Gas Pressure Audit: Ensure R32 or R410 refrigerant is at optimal pressure.
2. Clean Drain Traps: Clogged drain pipes trap dirty water, causing fungal odor and indoor ceiling leaks.
3. Use GEEPY Anti-Rust Coated servicing to create a protective barrier on copper joints.

Booking regular professional diagnostics on GEEPY ensures your AC cools efficiently and consumes 30% less electricity, Ji!`,
      date: "July 18, 2026",
      readTime: "5 min read",
      author: "Rajesh Shrivastav (AC Lead Architect)",
      category: "AC Repair Guides"
    },
    {
      id: 2,
      title: "The Silent Plumbing Danger: High Pressure Water Waves in High-Rises",
      summary: "Modern high-rise apartments in Bengaluru and Noida face pressure waves that crack pipelines overnight. GEEPY Plumbers explain how pressure regulators work.",
      content: `Living on the 14th or 22nd floor of a premium high-rise apartment offers beautiful skyline views but subjects your plumbing lines to immense gravity-induced water pressure. When valves are opened or shut rapidly in high-density blocks, it sends shockwaves (known as 'Water Hammer') that crack CPVC joints behind wall tiles.

The Symptoms of Pressure Danger:
- High-pitched whistling sounds in faucets
- Intermittent thuds when switching off taps
- Tiny damp spots on wall paint near bathroom walls

How GEEPY Solves It:
Our technicians carry certified dynamic water pressure gauges. We measure water inlet bar ratings and install high-quality Brass Pressure Reducing Valves (PRVs). This keeps household water pressure capped at 3 BAR, preserving your expensive shower systems, bidets, and pipeline infrastructure from bursting, Ji.`,
      date: "July 15, 2026",
      readTime: "4 min read",
      author: "Arun Nair (Head of Plumbing Engineering)",
      category: "Plumbing Tips"
    },
    {
      id: 3,
      title: "Understanding Earthing Safety Standards for Indian Smart Homes",
      summary: "Fluctuating voltages can destroy smart refrigerators and home theaters. Discover GEEPY's CBI-aligned household earthing safety checklists.",
      content: `With the rise of smart home assistants, ambient false-ceiling lights, and premium EV chargers in Indian driveways, electrical loads have skyrocketed. Inadequate household earthing is the single largest cause of fire hazards and device failures across Indian cities.

CBI Earthing Safety Checklist:
1. Neutral-to-Earth Voltage: Must always be under 2.0 Volts. Anything above indicates corroded ground copper rods.
2. Ground Pit Hydration: Ground charcoal-salt pits need regular hydration during dry summer months to maintain low soil resistance.
3. Install Dual-Pole RCBOs: Standard MCBs only protect against short circuits. RCBOs detect minor shocks (leakage current) and shut down household mains in 30 milliseconds to save lives.

Always book a professional GEEPY Earthing Diagnostics audit before installing heavy appliances like washing machines or EV home charging docks. Your home is precious—keep it safe, Ji!`,
      date: "July 12, 2026",
      readTime: "6 min read",
      author: "Sanjay Kumar (Master Electrical Assessor)",
      category: "Electrical Care"
    }
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 min-h-[500px]">
        
        {/* SIDEBAR NAVIGATION TABS */}
        <div className="bg-slate-50 dark:bg-slate-950 p-6 border-r border-slate-150 dark:border-slate-850 space-y-4">
          <div className="space-y-1">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest block">GEEPY Information Hub</h3>
            <p className="text-[10px] text-slate-500">Legal Policies & Technical Guides</p>
          </div>

          <div className="flex flex-col gap-1.5 pt-4">
            <button
              onClick={() => { setActiveTab("privacy"); setActivePostId(null); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "privacy" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Privacy Policy</span>
            </button>

            <button
              onClick={() => { setActiveTab("terms"); setActivePostId(null); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "terms" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Terms of Service</span>
            </button>

            <button
              onClick={() => { setActiveTab("refund"); setActivePostId(null); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "refund" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Refund Policy</span>
            </button>

            <button
              onClick={() => { setActiveTab("about"); setActivePostId(null); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "about" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Heart className="w-4 h-4" />
              <span>About GEEPY</span>
            </button>

            <button
              onClick={() => { setActiveTab("blog"); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "blog" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Our Blog</span>
            </button>

            <button
              onClick={() => { setActiveTab("faq"); setActivePostId(null); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "faq" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Help & FAQ</span>
            </button>

            <button
              onClick={() => { setActiveTab("contact"); setActivePostId(null); }}
              className={`w-full text-left py-2 px-3.5 rounded-xl text-xs font-black flex items-center gap-2.5 transition-all cursor-pointer ${
                activeTab === "contact" 
                  ? "bg-[#0F62FE] text-white shadow-md shadow-blue-500/10" 
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contact Desk</span>
            </button>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="w-full mt-6 bg-slate-900 dark:bg-slate-800 text-white py-2 rounded-xl text-xs font-black cursor-pointer shadow-sm hover:opacity-90"
            >
              ✕ Back to Simulator
            </button>
          )}
        </div>

        {/* CONTENT VIEWPORT CONTAINER */}
        <div className="col-span-3 p-8 max-h-[640px] overflow-y-auto">
          
          {/* PRIVACY POLICY */}
          {activeTab === "privacy" && (
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <Shield className="w-6 h-6 text-[#0F62FE]" />
                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Privacy & Information Policy</h2>
              </div>
              <p className="text-[10px] text-slate-400">Effective: July 19, 2026. Aligned with Indian IT Act, 2000 & Digital Personal Data Protection (DPDP) Act, 2023.</p>
              
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">1. Information We Collect</h3>
              <p>
                GEEPY collects mobile numbers, customer-declared addresses, GPS locations for real-time technician matching, billing UPI references, and transaction logs. We store coordinates strictly during active doorstop dispatch cycles.
              </p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">2. Real-time GPS Location Use</h3>
              <p>
                To support our **AI Lead Distribution System**, we track the geographical coordinates of online technicians and customers. Technicians' locations are processed to coordinate routing and display live scooter transits. Customer location maps are shared with the single winning technician assigned to the job.
              </p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">3. Data Preservation</h3>
              <p>
                We do not sell consumer mobile databases or doorstep addresses. All personal records are preserved securely using encrypted cloud frameworks. Financial credentials or banking passwords are never accessed or stored by our servers.
              </p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">4. Grievance Redressal Officer</h3>
              <p>
                In compliance with Indian laws, queries or complaints regarding customer personal details can be reported directly to our Nodal Grievance Desk at **+91 9771804304** or via WhatsApp.
              </p>
            </div>
          )}

          {/* TERMS OF SERVICE */}
          {activeTab === "terms" && (
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <Scale className="w-6 h-6 text-[#0F62FE]" />
                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Terms of Marketplace Service</h2>
              </div>
              <p className="text-[10px] text-slate-400">Effective: July 19, 2026. Governs GEEPY Consumer Marketplace & Lead Distribution Systems.</p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">1. Safety Verification Backgrounds</h3>
              <p>
                GEEPY provides an aggregator marketplace connecting independent doorstep professionals with homeowners. Technicians must provide genuine CBI-compliant identity cards and clear background check clearances to maintain access to premium leads.
              </p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">2. Bidding Cascades & Lead Allocations</h3>
              <p>
                When a customer registers a doorstep repair booking, our AI engine broadcasts lead cards containing customer city, distance, and task values to the 5 nearest online technicians. Technicians acknowledge that lead sales are final, subject to the **Lead Refund System**.
              </p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">3. OTP Doorstep Security Protocols</h3>
              <p>
                To protect homeowners and register actual job initiations, technicians must collect a 4-digit **Start OTP** from the customer at their doorstep. Work must complete only after registering the **Complete OTP** sent to the consumer's registered mobile number, Ji.
              </p>

              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-4">4. Dispute Jurisdiction</h3>
              <p>
                These terms are governed under Indian judiciary frameworks. All dispute arbitrations are held in Bengaluru courts, Karnataka, India.
              </p>
            </div>
          )}

          {/* REFUND POLICY */}
          {activeTab === "refund" && (
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <Award className="w-6 h-6 text-[#00C853]" />
                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Consumer Protection & Lead Refund Policy</h2>
              </div>
              <p className="text-[10px] text-slate-400">Effective: July 19, 2026. Transparency guidelines for homeowners & technician wallets.</p>

              <h3 className="font-extrabold text-sm text-[#0F62FE]">1. Consumer Doorstep Repair Warranty</h3>
              <p>
                All completed AC, Plumber and Electrical services completed via GEEPY are backed by a automatic **20-day doorstep cooling and leakage warranty**. If the repair fails or joint leakages reoccur within the 20 days, GEEPY will dispatch another technician for free, Ji.
              </p>

              <h3 className="font-extrabold text-sm text-red-500">2. Technician Lead Refund System</h3>
              <p>
                We protect our independent doorstep technicians. GEEPY strictly forbids fake requests. Technicians can request a 100% wallet refund for purchased leads in three instances:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Wrong Number:</strong> Customer phone is switched off, is out of service, or connects to someone else saying wrong number.</li>
                <li><strong>Duplicate Lead:</strong> The same household registered two bookings for the identical repair.</li>
                <li><strong>Fake Lead:</strong> Address listed does not exist, is a vacant plot, or is completely bogus.</li>
              </ul>
              <p>
                Evidence can be submitted directly through the Technician App. Approved claims credit lead costs back to your lead wallet in real-time, Ji!
              </p>
            </div>
          )}

          {/* ABOUT GEEPY */}
          {activeTab === "about" && (
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <Heart className="w-6 h-6 text-red-500 animate-pulse" />
                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">About GEEPY Technologies</h2>
              </div>
              <p className="text-sm font-bold text-slate-800 dark:text-white leading-relaxed">
                GEEPY is India's most trusted premium doorstep technician network, bringing reliable, dynamic AI matching systems to home service industries, Ji!
              </p>
              <p>
                Founded in 2026 by Indian software architects, GEEPY bridges the transparency gap in household repairing. Traditional networks suffer from bloated middleman commissions, high rates of fake lead scams for technicians, and slow doorstep arrival timelines.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl text-center space-y-1">
                  <span className="text-xl block">🇮🇳</span>
                  <span className="font-bold text-slate-900 dark:text-white block text-xs">Made in India</span>
                  <p className="text-[10px] text-slate-400">Custom tailored for Indian homes and local pricing standards.</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl text-center space-y-1">
                  <span className="text-xl block">⚡</span>
                  <span className="font-bold text-slate-900 dark:text-white block text-xs">AI Match Broker</span>
                  <p className="text-[10px] text-slate-400">Nearest 5 online technicians contacted under 15 seconds.</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl text-center space-y-1">
                  <span className="text-xl block">🛡️</span>
                  <span className="font-bold text-[#00C853] block text-xs">CBI Background Cleared</span>
                  <p className="text-[10px] text-slate-400">Full identity card, reference, and criminal checks verified.</p>
                </div>
              </div>
            </div>
          )}

          {/* BLOG */}
          {activeTab === "blog" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-[#0F62FE]" />
                  <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">GEEPY Engineering & Homecare Blog</h2>
                </div>
                {activePostId !== null && (
                  <button 
                    onClick={() => setActivePostId(null)}
                    className="text-xs text-[#0F62FE] font-bold border border-[#0F62FE]/20 hover:bg-[#0F62FE]/5 py-1 px-3 rounded-lg cursor-pointer"
                  >
                    ← Back to Blog List
                  </button>
                )}
              </div>

              {activePostId === null ? (
                <div className="space-y-6">
                  {BLOG_POSTS.map(post => (
                    <div 
                      key={post.id} 
                      onClick={() => { setActivePostId(post.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-150 dark:border-slate-850 hover:border-[#0F62FE]/30 transition-all cursor-pointer space-y-2 group"
                    >
                      <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
                        <span className="text-[#0F62FE] uppercase">{post.category}</span>
                        <span>{post.date} • {post.readTime}</span>
                      </div>
                      <h3 className="font-black text-sm text-slate-900 dark:text-white group-hover:text-[#0F62FE] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
                        {post.summary}
                      </p>
                      <span className="text-[10px] text-[#0F62FE] font-black inline-flex items-center gap-0.5 mt-2">
                        Read Full Article <Sparkles className="w-3 h-3 text-[#FFB300]" />
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                (() => {
                  const post = BLOG_POSTS.find(p => p.id === activePostId);
                  if (!post) return null;
                  return (
                    <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <div className="space-y-1">
                        <span className="text-[10px] text-[#0F62FE] font-black uppercase">{post.category}</span>
                        <h1 className="text-xl font-black font-display text-slate-900 dark:text-white leading-tight">
                          {post.title}
                        </h1>
                        <p className="text-[10px] text-slate-400 font-bold">Published: {post.date} • Authored by {post.author}</p>
                      </div>

                      <div className="whitespace-pre-line text-xs leading-relaxed space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                        {post.content}
                      </div>

                      <div className="mt-8 p-4 bg-blue-50/50 dark:bg-slate-950 rounded-2xl border border-blue-500/10 text-center">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200">Need diagnostic assistance?</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">GEEPY's master technicians are nearby. Set customer booking coordinates now, Ji!</p>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* CONTACT DESK */}
          {activeTab === "contact" && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
                <Mail className="w-6 h-6 text-[#0F62FE]" />
                <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">24/7 GEEPY Support Desk</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Contact detail cards */}
                <div className="space-y-4 text-xs text-slate-500">
                  <p className="text-xs leading-normal">
                    Have inquiries, bill verification requests, or subscription billing questions? Reach our Indian support desk instantly via emergency call, WhatsApp dispatch or standard ticket forms, Ji.
                  </p>

                  <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-3 text-slate-700 dark:text-slate-300">
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-[#0F62FE]" />
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">24/7 Phone Support</span>
                        <a href="tel:+919771804304" className="font-black text-xs text-slate-800 dark:text-white hover:underline">+91 97718 04304</a>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <MessageSquare className="w-4 h-4 text-[#00C853]" />
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">WhatsApp Instant Dispatch</span>
                        <a href="https://wa.me/919771804304" className="font-black text-xs text-slate-800 dark:text-white hover:underline">+91 97718 04304</a>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#FFB300]" />
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Corporate HQ Hub</span>
                        <p className="text-xs">GEEPY Technologies, Indiranagar Double Road, Bengaluru, KA 560038, India.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit contact form */}
                <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-3xl border border-slate-150 dark:border-slate-850 space-y-4">
                  <h3 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Leave an instant ticket inquiry</h3>
                  
                  {isSubmitted ? (
                    <div className="py-12 text-center text-xs text-[#00C853] space-y-2">
                      <Check className="w-10 h-10 mx-auto bg-[#00C853]/15 p-2 rounded-full font-black animate-bounce" />
                      <p className="font-bold">Ticket Registered Successfully, Ji!</p>
                      <p className="text-[10px] text-slate-400">A GEEPY support engineer will call you in 15 minutes.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-3.5">
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Pooja Sharma"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl p-2.5 text-xs outline-none focus:border-[#0F62FE]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">WhatsApp / Phone *</label>
                        <input
                          type="tel"
                          required
                          value={contactPhone}
                          onChange={(e) => setContactPhone(e.target.value)}
                          placeholder="+91 97718 04304"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl p-2.5 text-xs outline-none focus:border-[#0F62FE]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Your Message *</label>
                        <textarea
                          required
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="How can we assist you with split AC gas leak audit, bidet cracks or plan recharges, Ji?"
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-xl p-2.5 text-xs outline-none focus:border-[#0F62FE] min-h-[80px]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#0F62FE] hover:bg-blue-600 text-white font-black py-2 rounded-xl text-xs shadow-md shadow-blue-500/10 cursor-pointer"
                      >
                        Submit Ticket Support
                      </button>
                    </form>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* HELP & FAQ */}
          {faqTab(faqSearch, setFaqSearch, openFaqIndex, setOpenFaqIndex, FAQS)}

        </div>

      </div>
    </div>
  );
}

function faqTab(
  faqSearch: string,
  setFaqSearch: (s: string) => void,
  openFaqIndex: number | null,
  setOpenFaqIndex: (idx: number | null) => void,
  faqsList: any[]
) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-[#0F62FE]" />
          <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Help & Frequently Asked Questions</h2>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-auto">
          <input
            type="text"
            placeholder="Search FAQ keywords..."
            value={faqSearch}
            onChange={(e) => setFaqSearch(e.target.value)}
            className="w-full sm:w-56 bg-slate-50 dark:bg-slate-950 text-xs border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-1.5 outline-none focus:border-[#0F62FE]"
          />
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
        </div>
      </div>

      <div className="space-y-3.5">
        {faqsList
          .filter(f => f.q.toLowerCase().includes(faqSearch.toLowerCase()) || f.a.toLowerCase().includes(faqSearch.toLowerCase()))
          .map((f, idx) => (
            <div 
              key={idx}
              className="border border-slate-150 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950/25 transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full text-left p-4 flex justify-between items-center font-bold text-xs text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-850 cursor-pointer"
              >
                <span>{f.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${openFaqIndex === idx ? "rotate-180 text-blue-500" : ""}`} />
              </button>
              
              {openFaqIndex === idx && (
                <div className="p-4 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                  {f.a}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
