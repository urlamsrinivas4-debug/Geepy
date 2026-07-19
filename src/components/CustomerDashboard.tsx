import React, { useState, useEffect } from "react";
import { 
  MapPin, Calendar, Clock, CreditCard, ShieldCheck, Sparkles, Navigation, 
  Tv, Eye, Wind, Droplet, Zap, CheckCircle, ArrowRight, User, Phone, 
  ArrowLeft, Receipt, Award, Star, RefreshCw, Smartphone, ShieldAlert, Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useGeepy, GeepyBooking } from "../context/GeepyContext";
import { SERVICES, INDIAN_CITIES } from "../data";

export default function CustomerDashboard() {
  const { 
    bookings, 
    activeBookingId, 
    setActiveBookingId, 
    createBooking, 
    payForBooking 
  } = useGeepy();

  // Selected Booking
  const activeBooking = bookings.find(b => b.id === activeBookingId) || bookings[0];

  // Booking process wizard states
  const [bookingStep, setBookingStep] = useState<"catalog" | "address" | "checkout" | "tracking">("catalog");
  const [selectedCategory, setSelectedCategory] = useState<"ac" | "plumbing" | "electrical" | "smarthome">("ac");
  const [selectedService, setSelectedService] = useState(SERVICES.find(s => s.category === "ac")!);

  // Customer form inputs
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [selectedCity, setSelectedCity] = useState("Bengaluru");
  const [addressLine, setAddressLine] = useState("");
  const [serviceDate, setServiceDate] = useState("Today");
  const [serviceTimeSlot, setServiceTimeSlot] = useState("11:00 AM - 1:00 PM");

  // GPS Map state
  const [detectingGps, setDetectingGps] = useState(false);
  const [mapCoords, setMapCoords] = useState({ lat: 12.9716, lng: 77.5946 }); // Bengaluru default
  const [mapAddress, setMapAddress] = useState("HSR Layout Sector 3, Bengaluru, KA");

  // Payment popup state
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Card">("UPI");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Auto-detect GPS trigger
  const handleAutoDetectLocation = () => {
    setDetectingGps(true);
    setTimeout(() => {
      // Simulate high-precision coordinate detection in major Indian sectors
      const mockCoordsByCity: Record<string, { lat: number; lng: number; addr: string }> = {
        "Bengaluru": { lat: 12.9141, lng: 77.6412, addr: "Flat 202, Block B, HSR Residency, HSR Layout Sector 3, Bengaluru, KA - 560102" },
        "Delhi NCR": { lat: 28.6139, lng: 77.2090, addr: "C-45, GK-1 Main Road, Greater Kailash, New Delhi - 110048" },
        "Mumbai": { lat: 19.0760, lng: 72.8777, addr: "Apartment 14, Silver Sands Colony, Andheri West, Mumbai, MH - 400053" },
        "Hyderabad": { lat: 17.3850, lng: 78.4867, addr: "Villas 5, Hilltop Enclave, Jubilee Hills, Hyderabad, TS - 500033" },
        "Pune": { lat: 18.5204, lng: 73.8567, addr: "Lotus Elite Wing D, Koregaon Park, Pune, MH - 411001" },
        "Chennai": { lat: 13.0827, lng: 80.2707, addr: "Block F, Anna Nagar East, Chennai, TN - 600102" },
        "Kolkata": { lat: 22.5726, lng: 88.3639, addr: "Sector 5 Block GP, Salt Lake City, Kolkata, WB - 700091" },
        "Patna": { lat: 25.5941, lng: 85.1376, addr: "Lane 3, Maurya Lok Sector, Kidwaipuri, Patna, BR - 800001" }
      };

      const cityConfig = mockCoordsByCity[selectedCity] || mockCoordsByCity["Bengaluru"];
      setMapCoords({ lat: cityConfig.lat, lng: cityConfig.lng });
      setMapAddress(cityConfig.addr);
      setAddressLine(cityConfig.addr);
      setDetectingGps(false);
    }, 1200);
  };

  // Map coordinate clicks (simulation)
  const handleMapGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Randomize slightly to simulate coordinate shifts on the visual grid click
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Scale coordinate offsets
    const latOffset = (y / rect.height - 0.5) * -0.05;
    const lngOffset = (x / rect.width - 0.5) * 0.05;

    const mockLatByCity: Record<string, number> = {
      "Bengaluru": 12.9141, "Delhi NCR": 28.6139, "Mumbai": 19.0760, "Hyderabad": 17.3850,
      "Pune": 18.5204, "Chennai": 13.0827, "Kolkata": 22.5726, "Patna": 25.5941
    };

    const baseLat = mockLatByCity[selectedCity] || 12.9141;
    const baseLng = 77.6412; // Bengaluru base

    const finalLat = baseLat + latOffset;
    const finalLng = baseLng + lngOffset;

    setMapCoords({ lat: finalLat, lng: finalLng });
    setMapAddress(`Sector Grid (${finalLat.toFixed(4)}, ${finalLng.toFixed(4)}), ${selectedCity}, India`);
    setAddressLine(`Flat ${Math.floor(100 + Math.random() * 800)}, Road ${Math.floor(1 + Math.random() * 12)}, Sector 3, ${selectedCity}`);
  };

  // Pricing calculations
  const basePrice = selectedService.price;
  const safetyCoverFee = 49;
  const gstRate = 0.18;
  const gstAmount = Math.round((basePrice + safetyCoverFee) * gstRate);
  const totalPrice = basePrice + safetyCoverFee + gstAmount;

  // Handle Booking Creation
  const handleCreateBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !addressLine) {
      alert("Namaste! Please provide your name, mobile, and address, Ji.");
      return;
    }

    const newBk = createBooking({
      customerName,
      phone: customerPhone,
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      price: totalPrice,
      basePrice,
      gstAmount,
      safetyCoverFee,
      city: selectedCity,
      address: addressLine,
      date: serviceDate,
      timeSlot: serviceTimeSlot,
      latitude: mapCoords.lat,
      longitude: mapCoords.lng,
    });

    setBookingStep("checkout");
  };

  // Process checkout mockup
  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentProcessing(true);
    
    setTimeout(() => {
      payForBooking(activeBooking.id, paymentMethod);
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setPaymentSuccess(false);
        setShowPaymentModal(false);
        setBookingStep("tracking");
      }, 1500);
    }, 2000);
  };

  // Re-run simulation for active bookings
  const handleSelectActiveBooking = (id: string) => {
    setActiveBookingId(id);
    setBookingStep("tracking");
  };

  return (
    <div className="w-full min-h-[85vh] bg-slate-50 dark:bg-slate-950 p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      
      {/* Top Banner Status Info */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold text-[#0F62FE] dark:text-blue-400 tracking-wider uppercase bg-blue-100/60 dark:bg-blue-900/30 px-3 py-1 rounded-full">
            Customer Panel
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1.5 tracking-tight">
            Schedule a Verified Geepy Doorstep Job
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
            Review live quotes, track active dispatches, and download GST warranty invoices.
          </p>
        </div>

        {/* Selected Booking Selection */}
        {bookings.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Track Order:</span>
            <select
              value={activeBookingId || ""}
              onChange={(e) => handleSelectActiveBooking(e.target.value)}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 rounded-xl px-3 py-2 outline-none focus:border-[#0F62FE]"
            >
              {bookings.map(b => (
                <option key={b.id} value={b.id}>
                  {b.id} ({b.status}) - {b.serviceTitle}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: WIZARD FLOW OR TRACKING (8/12 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Quick Sub-Navigation Wizard steps */}
          {bookingStep !== "tracking" && (
            <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-150 dark:border-slate-800 flex justify-between items-center text-xs font-bold text-slate-400 gap-2 overflow-x-auto">
              <button 
                onClick={() => setBookingStep("catalog")}
                className={`flex-1 py-2 px-3 rounded-xl transition-all whitespace-nowrap ${bookingStep === "catalog" ? "bg-blue-50 text-[#0F62FE] dark:bg-blue-950/40 dark:text-blue-400" : "hover:text-slate-700 dark:hover:text-slate-300"}`}
              >
                1. Select Service & Quote
              </button>
              <span className="text-slate-300">/</span>
              <button 
                disabled={bookingStep === "catalog"}
                onClick={() => setBookingStep("address")}
                className={`flex-1 py-2 px-3 rounded-xl transition-all whitespace-nowrap ${bookingStep === "address" ? "bg-blue-50 text-[#0F62FE] dark:bg-blue-950/40 dark:text-blue-400" : "hover:text-slate-700 dark:hover:text-slate-300 disabled:opacity-40"}`}
              >
                2. Address & Mock Maps
              </button>
              <span className="text-slate-300">/</span>
              <button 
                disabled={bookingStep === "catalog" || bookingStep === "address"}
                onClick={() => setBookingStep("checkout")}
                className={`flex-1 py-2 px-3 rounded-xl transition-all whitespace-nowrap ${bookingStep === "checkout" ? "bg-blue-50 text-[#0F62FE] dark:bg-blue-950/40 dark:text-blue-400" : "hover:text-slate-700 dark:hover:text-slate-300 disabled:opacity-40"}`}
              >
                3. Secure Payment
              </button>
            </div>
          )}

          <AnimatePresence mode="wait">
            
            {/* STEP 1: SERVICE SELECTION */}
            {bookingStep === "catalog" && (
              <motion.div 
                key="catalog"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Choose Your Service Category</h3>
                  <p className="text-xs text-slate-500 mt-1">Select from our 5-star government-certified doorstep services.</p>
                </div>

                {/* Categories tab pills */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { id: "ac", label: "AC Repair", icon: <Wind className="w-4 h-4 text-blue-500" /> },
                    { id: "plumbing", label: "Plumbing", icon: <Droplet className="w-4 h-4 text-emerald-500" /> },
                    { id: "electrical", label: "Electrician", icon: <Zap className="w-4 h-4 text-amber-500" /> },
                    { id: "smarthome", label: "Smart CCTV", icon: <Eye className="w-4 h-4 text-purple-500" /> }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategory(cat.id as any);
                        setSelectedService(SERVICES.find(s => s.category === cat.id)!);
                      }}
                      className={`flex items-center gap-2 p-3 rounded-2xl border text-left transition-all ${
                        selectedCategory === cat.id
                          ? "bg-slate-950 text-white border-slate-950 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-500/40 font-bold"
                          : "bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100 dark:bg-slate-850 dark:text-slate-300 dark:border-slate-800"
                      }`}
                    >
                      {cat.icon}
                      <span className="text-xs font-semibold">{cat.label}</span>
                    </button>
                  ))}
                </div>

                {/* Service Offerings Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.filter(s => s.category === selectedCategory).map(srv => (
                    <div
                      key={srv.id}
                      onClick={() => setSelectedService(srv)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                        selectedService.id === srv.id
                          ? "border-[#0F62FE] bg-blue-50/25 dark:border-blue-500 dark:bg-blue-950/10 shadow-sm ring-1 ring-blue-500/20"
                          : "border-slate-150 dark:border-slate-800 hover:border-slate-250 dark:hover:border-slate-700"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-slate-950 dark:text-white text-sm leading-snug">{srv.title}</h4>
                          <span className="text-[10px] font-mono font-bold bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            ★{srv.rating}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{srv.description}</p>
                      </div>

                      <div className="flex justify-between items-center mt-4 pt-3 border-t border-dashed border-slate-100 dark:border-slate-800">
                        <span className="text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded">
                          ⏱️ {srv.duration}
                        </span>
                        <span className="text-sm font-black text-slate-900 dark:text-white">₹{srv.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Service inclusions card */}
                <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-bold mb-2 uppercase tracking-wide text-[10px]">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFB300] fill-[#FFB300]/20" />
                    <span>GEEPY Professional Inclusions for {selectedService.title}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 dark:text-slate-300">
                    {selectedService.benefits.map((b, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Forward trigger */}
                <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold">UPFRONT PRICE</span>
                    <p className="text-base font-black text-slate-900 dark:text-white">₹{selectedService.price} <span className="text-[10px] font-normal text-slate-400">+ GST</span></p>
                  </div>
                  <button
                    onClick={() => setBookingStep("address")}
                    className="bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl flex items-center gap-2 transition-all shadow-md text-xs sm:text-sm cursor-pointer"
                  >
                    <span>Proceed to Slot & Maps</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: ADDRESS, TIMING & MAPS */}
            {bookingStep === "address" && (
              <motion.form 
                key="address"
                onSubmit={handleCreateBookingSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-5"
              >
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Where & When do you need the service?</h3>
                  <p className="text-xs text-slate-500 mt-1">Specify your doorstep address, pin coordinates on our mock map, and select slot, Ji.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-4">
                    {/* Operating City */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">Select Indian City *</label>
                      <select
                        value={selectedCity}
                        onChange={(e) => {
                          setSelectedCity(e.target.value);
                          // Shift coords default
                        }}
                        required
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm outline-none focus:border-[#0F62FE] dark:focus:border-blue-500"
                      >
                        {INDIAN_CITIES.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    {/* Customer Personal Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                          <input
                            type="text"
                            placeholder="e.g. Anand"
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            required
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm outline-none focus:border-[#0F62FE] dark:focus:border-blue-500 text-slate-950 dark:text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">WhatsApp Mobile *</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                          <input
                            type="tel"
                            placeholder="e.g. 9771804304"
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            required
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs sm:text-sm outline-none focus:border-[#0F62FE] dark:focus:border-blue-500 text-slate-950 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Service Date Selectors */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">Preferred Doorstep Date *</label>
                      <div className="grid grid-cols-3 gap-2">
                        {["Today", "Tomorrow", "Day After"].map(d => (
                          <button
                            type="button"
                            key={d}
                            onClick={() => setServiceDate(d)}
                            className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all ${
                              serviceDate === d 
                                ? 'bg-slate-950 text-white border-slate-950 dark:bg-blue-900 dark:border-blue-500' 
                                : 'bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                            }`}
                          >
                            {d}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slot Selectors */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">Select Arrival Slot *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          "8:00 AM - 10:00 AM",
                          "11:00 AM - 1:00 PM",
                          "2:00 PM - 4:00 PM",
                          "4:00 PM - 6:00 PM"
                        ].map(slot => (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setServiceTimeSlot(slot)}
                            className={`py-2 px-1 rounded-xl text-xs font-medium border text-center transition-all ${
                              serviceTimeSlot === slot
                                ? 'bg-emerald-500 text-white border-emerald-500 font-bold'
                                : 'bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* GOOGLE MAPS SIMULATOR */}
                  <div className="flex flex-col space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1">
                        <Navigation className="w-3.5 h-3.5 text-red-500" />
                        <span>Interactive GPS Pin locator *</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleAutoDetectLocation}
                        disabled={detectingGps}
                        className="text-[10px] font-bold text-blue-500 flex items-center gap-1 hover:underline"
                      >
                        {detectingGps ? (
                          <RefreshCw className="w-3 h-3 animate-spin" />
                        ) : (
                          "📍 Detect GPS"
                        )}
                      </button>
                    </div>

                    {/* Simulated Map Canvas */}
                    <div 
                      onClick={handleMapGridClick}
                      className="relative h-48 bg-slate-100 dark:bg-slate-950 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-inner flex items-center justify-center cursor-crosshair group"
                      title="Click on grid map to pinpoint custom address coordinates"
                    >
                      {/* Grid background lines */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px]" />
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_32px,transparent_32px),linear-gradient(to_bottom,#0000000a_32px,transparent_32px)] bg-[size:64px_64px] dark:bg-[linear-gradient(to_right,#ffffff03_32px,transparent_32px),linear-gradient(to_bottom,#ffffff03_32px,transparent_32px)]" />

                      {/* Map abstract roads */}
                      <div className="absolute w-full h-1.5 bg-slate-200/50 dark:bg-slate-800/50 top-1/3 left-0" />
                      <div className="absolute w-full h-1.5 bg-slate-200/50 dark:bg-slate-800/50 bottom-1/4 left-0" />
                      <div className="absolute w-2 h-full bg-slate-200/50 dark:bg-slate-800/50 left-1/4 top-0" />
                      <div className="absolute w-2 h-full bg-slate-200/50 dark:bg-slate-800/50 right-1/3 top-0" />

                      {/* Map landmark parks */}
                      <div className="absolute w-12 h-10 bg-emerald-100/40 dark:bg-emerald-950/20 rounded-xl top-1/4 right-8 flex items-center justify-center text-[8px] font-bold text-emerald-600 font-mono">
                        HSR Park
                      </div>
                      <div className="absolute w-14 h-8 bg-blue-100/40 dark:bg-blue-950/20 rounded-xl bottom-6 left-1/3 flex items-center justify-center text-[8px] font-bold text-blue-600 font-mono">
                        Geepy Hub
                      </div>

                      {/* Map Coordinate Text Indicator */}
                      <span className="absolute top-2 left-3 text-[9px] font-mono font-bold bg-slate-900/80 text-slate-300 py-0.5 px-2 rounded-md">
                        Coords: {mapCoords.lat.toFixed(4)}° N, {mapCoords.lng.toFixed(4)}° E
                      </span>

                      {/* Red Marker on Coordinates Pin */}
                      <div className="absolute text-center flex flex-col items-center select-none pointer-events-none transform -translate-y-4">
                        <MapPin className="w-8 h-8 text-red-500 drop-shadow-lg fill-red-500/20 animate-bounce" />
                        <span className="bg-slate-950 text-white font-bold text-[8px] tracking-tight px-1.5 py-0.5 rounded shadow leading-none uppercase">
                          My House
                        </span>
                      </div>

                      {/* Instruction helper text overlay */}
                      <div className="absolute bottom-2 inset-x-0 text-center select-none pointer-events-none">
                        <span className="bg-slate-900/70 text-slate-300 font-medium text-[8px] px-2 py-0.5 rounded">
                          Click grid map to drag or pin house
                        </span>
                      </div>
                    </div>

                    {/* Address Line textarea Input */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5">Full Doorstep Flat & Sector Address *</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="e.g. Apartment 303, Wing C, Landmark Temple, Sector 3"
                        value={addressLine}
                        onChange={(e) => setAddressLine(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:border-[#0F62FE] dark:focus:border-blue-500 resize-none text-slate-900 dark:text-white"
                      />
                      <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1 font-mono">
                        <span>📍 GPS Location match:</span> 
                        <span className="text-slate-500 font-semibold line-clamp-1">{mapAddress}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Back / Forward Controls */}
                <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                  <button
                    type="button"
                    onClick={() => setBookingStep("catalog")}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                  >
                    ← Back to selection
                  </button>
                  <button
                    type="submit"
                    className="bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-2xl flex items-center gap-1.5 text-xs sm:text-sm shadow-md cursor-pointer"
                  >
                    <span>Schedule & Summary</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.form>
            )}

            {/* STEP 3: BOOKING SUMMARY & PAYMENT TRIGGERS */}
            {bookingStep === "checkout" && activeBooking && (
              <motion.div 
                key="checkout"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-150 dark:border-slate-800 shadow-sm space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Secure Payment Checklist</h3>
                  <p className="text-xs text-slate-500 mt-1">Review your upfront Indian tax receipt invoice below and select your payment method.</p>
                </div>

                {/* Bill details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Order Overview receipt */}
                  <div className="bg-slate-50 dark:bg-slate-850 p-5 rounded-2xl border border-slate-150 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-700 pb-2">
                      <span className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1">
                        <Receipt className="w-4 h-4 text-slate-400" />
                        <span>Tax Invoice Summary</span>
                      </span>
                      <span className="font-mono text-[10px] bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300 px-2 py-0.5 rounded font-bold uppercase">
                        {activeBooking.id}
                      </span>
                    </div>

                    <div className="space-y-2 font-medium">
                      <p className="flex justify-between"><span>Customer:</span> <span className="font-bold text-slate-900 dark:text-white">{activeBooking.customerName}</span></p>
                      <p className="flex justify-between"><span>Address:</span> <span className="text-slate-800 dark:text-slate-200 text-right max-w-[200px] line-clamp-1">{activeBooking.address}</span></p>
                      <p className="flex justify-between"><span>Time Scheduled:</span> <span className="font-bold text-[#00C853]">{activeBooking.date}, {activeBooking.timeSlot}</span></p>
                      <p className="flex justify-between"><span>City Hub:</span> <span className="font-semibold">{activeBooking.city}</span></p>
                    </div>

                    <div className="border-t border-dashed border-slate-200 dark:border-slate-700 pt-3 space-y-1.5 font-mono">
                      <p className="flex justify-between text-slate-500"><span>Base Service Rate</span> <span>₹{activeBooking.basePrice}</span></p>
                      <p className="flex justify-between text-slate-500"><span>Safety Sanitization Pack</span> <span>₹{activeBooking.safetyCoverFee}</span></p>
                      <p className="flex justify-between text-slate-500"><span>CGST (9%) + SGST (9%)</span> <span>₹{activeBooking.gstAmount}</span></p>
                      <p className="flex justify-between font-bold text-sm text-slate-900 dark:text-white pt-2.5 border-t border-dashed border-slate-200 dark:border-slate-700">
                        <span>Grand Total Bill</span> <span className="text-[#0F62FE]">₹{activeBooking.price}</span>
                      </p>
                    </div>
                  </div>

                  {/* Payment Choices */}
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Select Payment Method *</span>
                    
                    {/* Cash */}
                    <div 
                      onClick={() => {
                        payForBooking(activeBooking.id, "Cash" as any);
                        setBookingStep("tracking");
                      }}
                      className="p-4 rounded-2xl border border-slate-150 dark:border-slate-800 hover:border-[#00C853] dark:hover:border-emerald-500 cursor-pointer transition-all flex items-center justify-between group bg-slate-50 dark:bg-slate-850"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💵</span>
                        <div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#00C853]">Cash After Completion</p>
                          <p className="text-[10px] text-slate-500">Pay direct cash/UPI to partner at your doorstep.</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </div>

                    {/* Online Card / UPI */}
                    <div 
                      onClick={() => {
                        setPaymentMethod("UPI");
                        setShowPaymentModal(true);
                      }}
                      className="p-4 rounded-2xl border border-slate-150 dark:border-slate-800 hover:border-[#0F62FE] dark:hover:border-blue-500 cursor-pointer transition-all flex items-center justify-between group bg-slate-50/50 dark:bg-slate-850"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">💳</span>
                        <div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0F62FE]">Secure Instant Online Pay</p>
                          <p className="text-[10px] text-slate-500">BHIM UPI, Credit/Debit cards with bank OTP protection.</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </div>

                    <div className="bg-blue-50/40 dark:bg-blue-950/10 border border-blue-500/10 p-3 rounded-xl flex items-start gap-2.5 text-[10px] text-slate-500">
                      <ShieldCheck className="w-5.5 h-5.5 text-[#00C853] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-700 dark:text-slate-200">100% Booking Protection Guarantee</span>
                        <p className="mt-0.5 leading-relaxed">Cancel booking at any point prior to OTP Start verification for a complete instant refund back to source, no-questions-asked.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
                  <button
                    onClick={() => setBookingStep("address")}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800"
                  >
                    ← Back to slot configuration
                  </button>
                </div>
              </motion.div>
            )}

            {/* LIVE TRACKING VIEW FOR ACTIVE BOOKINGS */}
            {bookingStep === "tracking" && activeBooking && (
              <motion.div 
                key="tracking"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-150 dark:border-slate-800 shadow-md overflow-hidden flex flex-col"
              >
                {/* Live tracking header progress */}
                <div className="p-5 sm:p-6 bg-slate-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#0F62FE]/15 rounded-full blur-3xl" />
                  
                  <div className="relative z-10 space-y-1">
                    <span className="text-[9px] font-mono font-bold text-[#FFB300] bg-[#FFB300]/10 px-2.5 py-0.5 rounded-full uppercase">
                      🚀 AI DISPATCH SYSTEM
                    </span>
                    <h3 className="text-lg font-black font-display tracking-tight text-white flex items-center gap-1.5">
                      <span>Order tracking:</span> 
                      <span className="text-blue-400 font-mono font-normal">{activeBooking.id}</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      Service booked: <span className="font-bold text-slate-200">{activeBooking.serviceTitle}</span>
                    </p>
                  </div>

                  <div className="relative z-10 shrink-0 text-left sm:text-right">
                    <span className="text-[10px] text-slate-400 block font-bold">CURRENT STATUS</span>
                    <span className="text-sm font-black text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-3 py-1 rounded-full inline-block mt-1">
                      {activeBooking.status === "Searching Tech" && "🔍 Auto-allocating near you..."}
                      {activeBooking.status === "Accepted" && "🤝 Assigned • Loading Tools..."}
                      {activeBooking.status === "Arriving" && "🛵 On the Way to Your Doorstep!"}
                      {activeBooking.status === "Arrived" && "🔔 Reached Doorstep!"}
                      {activeBooking.status === "In Progress" && "⚙️ Active Repair Session"}
                      {activeBooking.status === "Completed" && "✅ Service Completed Successfully!"}
                    </span>
                  </div>
                </div>

                {/* Progress horizontal steps mapping */}
                <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 flex justify-between items-center text-[10px] sm:text-xs font-bold text-slate-400 gap-3 overflow-x-auto scrollbar-none">
                  {[
                    { label: "Booked", active: true },
                    { label: "Assigned", active: ["Accepted", "Arriving", "Arrived", "In Progress", "Completed"].includes(activeBooking.status) },
                    { label: "On the way", active: ["Arriving", "Arrived", "In Progress", "Completed"].includes(activeBooking.status) },
                    { label: "In Progress", active: ["In Progress", "Completed"].includes(activeBooking.status) },
                    { label: "Done", active: activeBooking.status === "Completed" }
                  ].map((st, i) => (
                    <div key={i} className="flex items-center gap-2 shrink-0">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] border ${st.active ? "bg-[#0F62FE] border-[#0F62FE] text-white" : "border-slate-200 dark:border-slate-700"}`}>
                        {i + 1}
                      </div>
                      <span className={st.active ? "text-slate-800 dark:text-slate-200" : "text-slate-400"}>{st.label}</span>
                    </div>
                  ))}
                </div>

                {/* Tracking Map & Details columns */}
                <div className="grid grid-cols-1 md:grid-cols-12">
                  
                  {/* Live transit visualization (7/12 cols) */}
                  <div className="md:col-span-7 h-64 md:h-80 relative bg-slate-100 dark:bg-slate-950 border-r border-slate-150 dark:border-slate-800 overflow-hidden">
                    {/* Map vector grid */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:16px_16px]" />
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000007_32px,transparent_32px),linear-gradient(to_bottom,#00000007_32px,transparent_32px)] bg-[size:64px_64px] dark:bg-[linear-gradient(to_right,#ffffff02_32px,transparent_32px),linear-gradient(to_bottom,#ffffff02_32px,transparent_32px)]" />
                    
                    {/* Simulated abstract transit route roads */}
                    <div className="absolute w-full h-2 bg-slate-200/50 dark:bg-slate-800/50 top-1/2 left-0" />
                    <div className="absolute w-2 h-full bg-slate-200/50 dark:bg-slate-800/50 left-1/2 top-0" />
                    <div className="absolute w-full h-2 bg-slate-200/30 dark:bg-slate-800/30 top-1/4 left-0" />
                    <div className="absolute w-2 h-full bg-slate-200/30 dark:bg-slate-800/30 right-1/4 top-0" />

                    {/* RED CUSTOMER RESIDENCY MARKER */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none z-10">
                      <div className="w-10 h-10 rounded-full bg-red-100/30 dark:bg-red-950/20 flex items-center justify-center animate-ping absolute -inset-1" />
                      <MapPin className="w-8 h-8 text-red-500 fill-red-500/20 mx-auto drop-shadow-md" />
                      <span className="bg-slate-950 text-white font-extrabold text-[8px] px-1.5 py-0.5 rounded shadow">Home</span>
                    </div>

                    {/* BLUE TECHNICIAN SCOOTER MARKER */}
                    {activeBooking.status !== "Searching Tech" && activeBooking.status !== "Completed" && (
                      <div 
                        className="absolute text-center z-20 pointer-events-none transition-all duration-1000 transform -translate-x-1/2 -translate-y-1/2"
                        style={{
                          top: activeBooking.status === "Accepted" ? "20%" :
                               activeBooking.status === "Arriving" ? "35%" :
                               activeBooking.status === "Arrived" ? "50%" : "50%",
                          left: activeBooking.status === "Accepted" ? "20%" :
                                activeBooking.status === "Arriving" ? "35%" :
                                activeBooking.status === "Arrived" ? "50%" : "50%",
                        }}
                      >
                        <div className="w-10 h-10 rounded-full bg-blue-100/30 dark:bg-blue-950/20 flex items-center justify-center animate-ping absolute -inset-1" />
                        <div className="w-9 h-9 rounded-full bg-[#0F62FE] text-white flex items-center justify-center shadow-lg border-2 border-white">
                          <span>🛵</span>
                        </div>
                        <span className="bg-blue-600 text-white font-extrabold text-[8px] px-1.5 py-0.5 rounded shadow whitespace-nowrap mt-1 inline-block">
                          {activeBooking.assignedTechName || "Technician"}
                        </span>
                      </div>
                    )}

                    {/* Simulation Help Notice */}
                    <div className="absolute bottom-2 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[9px] px-2.5 py-1 rounded-md">
                      {activeBooking.status === "Searching Tech" && "🔍 AI Dispatch is broadcasting coordinates..."}
                      {activeBooking.status === "Accepted" && "🤝 Ramesh approved lead! Loading Toolkit..."}
                      {activeBooking.status === "Arriving" && "🛵 Transit: Scooter moving smoothly to your pin"}
                      {activeBooking.status === "Arrived" && "🔔 Ring Ring! Ramesh Kumar is at your gate, Ji!"}
                      {activeBooking.status === "In Progress" && "⚙️ Active Session: Ramesh is servicing your unit"}
                      {activeBooking.status === "Completed" && "✅ Job completed. Ramesh bid you goodbye!"}
                    </div>
                  </div>

                  {/* Dispatch details sidebar right (5/12 cols) */}
                  <div className="md:col-span-5 p-5 space-y-4 text-xs">
                    
                    {/* Technician Profile brief */}
                    {activeBooking.status !== "Searching Tech" ? (
                      <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#0F62FE] shrink-0">
                            <img 
                              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" 
                              alt="Technician Ramesh" 
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-extrabold text-slate-950 dark:text-white leading-tight">
                              {activeBooking.assignedTechName || "Ramesh Kumar"}
                            </h4>
                            <p className="text-[10px] text-[#00C853] font-bold mt-0.5 flex items-center gap-0.5">
                              ★{activeBooking.assignedTechRating || 4.9} Verified Master Technician
                            </p>
                          </div>
                        </div>

                        <div className="border-t border-dashed border-slate-200 dark:border-slate-700/80 pt-2.5 grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          <p>City Hub: <span className="text-slate-800 dark:text-slate-200 font-bold">{activeBooking.city}</span></p>
                          <p>Contact: <span className="font-mono">{activeBooking.assignedTechPhone}</span></p>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-amber-50/50 dark:bg-amber-950/15 border border-amber-500/10 p-4 rounded-2xl text-center space-y-2">
                        <RefreshCw className="w-6 h-6 text-amber-500 animate-spin mx-auto" />
                        <h4 className="font-bold text-slate-950 dark:text-white">Awaiting Partner Acceptance</h4>
                        <p className="text-[11px] text-slate-500">
                          Our AI engine is broadcasting this doorstep request to the nearest 5 available online technicians. 90s countdown timer started!
                        </p>
                      </div>
                    )}

                    {/* OTP Security Verification PIN Card */}
                    {activeBooking.status !== "Completed" && activeBooking.status !== "Searching Tech" && (
                      <div className="bg-slate-950 text-white rounded-2xl p-4.5 border border-white/5 space-y-3 shadow-md relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/15 rounded-full blur-xl" />
                        
                        <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                          🔐 SECURITY OTP CODES
                        </span>
                        
                        <p className="text-[11px] text-slate-400">
                          Share these mandatory 4-digit security PIN codes with your technician to authorize execution and guarantee warranty tracking:
                        </p>

                        <div className="grid grid-cols-2 gap-3.5 pt-1.5">
                          {/* Start OTP */}
                          <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 text-center">
                            <span className="text-[9px] text-slate-400 block font-bold uppercase">To START repair</span>
                            <span className="text-xl font-black font-mono text-[#0F62FE] tracking-widest block mt-1">
                              {activeBooking.startOtp}
                            </span>
                          </div>

                          {/* Complete OTP */}
                          <div className="bg-white/5 p-2.5 rounded-xl border border-white/5 text-center">
                            <span className="text-[9px] text-slate-400 block font-bold uppercase">To COMPLETE & SAVE</span>
                            <span className="text-xl font-black font-mono text-emerald-400 tracking-widest block mt-1">
                              {activeBooking.completeOtp}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Payment status and Invoicing actions */}
                    <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-2xl border border-slate-150 dark:border-slate-800 space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-slate-500">PAYMENT STATUS:</span>
                        <span className={`font-extrabold px-2 py-0.5 rounded text-[10px] ${activeBooking.paymentStatus === "Paid" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400" : "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"}`}>
                          {activeBooking.paymentStatus === "Paid" ? `Paid via ${activeBooking.paymentMethod}` : "Pending Doorstep Cash/UPI"}
                        </span>
                      </div>

                      {activeBooking.paymentStatus !== "Paid" && (
                        <button
                          onClick={() => {
                            setPaymentMethod("UPI");
                            setShowPaymentModal(true);
                          }}
                          className="w-full bg-[#0F62FE] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-xl text-xs shadow transition-colors cursor-pointer"
                        >
                          💳 Pay Online Now (₹{activeBooking.price})
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: BOOKINGS DIRECTORY, COMPLETED TAX INVOICES & WARRANTIES (4/12 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Active / Completed bookings list */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-black font-display text-slate-950 dark:text-white uppercase tracking-wider">
              📜 My Bookings History
            </h3>

            {bookings.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400 space-y-2">
                <span>📁 No previous jobs found.</span>
                <p className="max-w-[200px] mx-auto text-[11px]">Book your first GEEPY doorstep specialist above to start tracking!</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                {bookings.map(b => (
                  <div
                    key={b.id}
                    onClick={() => {
                      setActiveBookingId(b.id);
                      setBookingStep("tracking");
                    }}
                    className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                      activeBookingId === b.id
                        ? "border-[#0F62FE] bg-blue-50/10 dark:border-blue-500"
                        : "border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850"
                    }`}
                  >
                    <div className="flex justify-between items-center font-bold">
                      <span className="font-mono text-slate-900 dark:text-slate-200">{b.id}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-extrabold ${
                        b.status === "Completed" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400" :
                        b.status === "Searching Tech" ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400" :
                        "bg-blue-100 text-[#0F62FE] dark:bg-blue-950 dark:text-blue-400"
                      }`}>
                        {b.status}
                      </span>
                    </div>
                    
                    <p className="font-semibold text-slate-800 dark:text-slate-200 mt-1.5 line-clamp-1">{b.serviceTitle}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{b.date}, {b.timeSlot}</p>
                    
                    <div className="flex justify-between items-center border-t border-dashed border-slate-100 dark:border-slate-800 pt-2 mt-2 text-[10px] text-slate-500 font-bold">
                      <span>GST Payout: ₹{b.price}</span>
                      <span className="text-[#0F62FE] hover:underline">Track Transit →</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ACTIVE WARRANTY CARD SECTION */}
          {bookings.some(b => b.status === "Completed") && (
            <div className="bg-slate-950 text-white rounded-3xl p-5 border border-white/5 shadow-lg space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C853]/15 rounded-full blur-2xl" />
              
              <div className="flex items-center gap-2">
                <Award className="w-5.5 h-5.5 text-emerald-400 shrink-0" />
                <h3 className="font-extrabold font-display uppercase text-xs tracking-wider">
                  🛡️ Active Doorstep Warranty
                </h3>
              </div>

              {bookings.filter(b => b.status === "Completed").map(cb => (
                <div key={cb.id} className="bg-white/5 p-3 rounded-2xl border border-white/5 text-xs space-y-2.5">
                  <div className="flex justify-between items-center font-bold">
                    <span className="font-semibold text-slate-300">AC/Appliance Shield</span>
                    <span className="text-[9px] bg-emerald-500 text-white px-2 py-0.5 rounded font-extrabold tracking-tight uppercase">
                      30 Days Active
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-normal">
                    Assigned Job: <span className="text-white font-semibold">{cb.serviceTitle}</span> has a 30-day money-back assurance active.
                  </p>

                  <div className="font-mono text-[10px] text-slate-400 space-y-1 pt-1 border-t border-white/5">
                    <p>Serial ID: <span className="text-slate-200 font-bold">{cb.id}-W</span></p>
                    <p>Expires On: <span className="text-emerald-400 font-bold">{cb.warrantyExpiryDate}</span></p>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Namaste, Ji! Your revisit request for job ${cb.id} has been registered with our relationship desk. A technician will call you back within 15 minutes to coordinate details completely free under your 30-day coverage, Ji!`);
                    }}
                    className="w-full bg-white/10 hover:bg-white/20 text-white text-center py-2 rounded-xl text-[10px] font-bold transition-all cursor-pointer"
                  >
                    Request Free Revisit under Warranty 🔧
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* PRINTABLE GST INVOICE SHEET COMPONENT */}
          {bookings.some(b => b.status === "Completed") && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-150 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="text-sm font-black font-display text-slate-950 dark:text-white uppercase tracking-wider">
                📄 GST Tax Invoices
              </h3>

              {bookings.filter(b => b.status === "Completed").map(cb => (
                <div key={cb.id} className="bg-slate-50 dark:bg-slate-850 p-3.5 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700/80 text-xs space-y-3">
                  <div className="flex justify-between font-bold">
                    <span className="text-[#0F62FE]">{cb.id}-INV</span>
                    <span className="text-[10px] text-slate-400">{cb.date}</span>
                  </div>

                  <div className="space-y-1 font-mono text-[10px] text-slate-500">
                    <p>Client: <span className="text-slate-800 dark:text-slate-200 font-bold">{cb.customerName}</span></p>
                    <p>Subtotal rate: <span className="font-bold">₹{cb.basePrice}</span></p>
                    <p>CGST (9%) + SGST (9%): <span className="font-bold">₹{cb.gstAmount}</span></p>
                    <p>Grand Total Paid: <span className="text-slate-900 dark:text-white font-bold">₹{cb.price}</span></p>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Downloading PDF Invoice for Order ${cb.id}. (Tax invoice complies with Central Board of Indirect Taxes & Customs, Govt. of India).`);
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-center py-2 rounded-xl text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Download Official Receipt 💾</span>
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* SECURE CHECKOUT PAYMENT GATEWAY MODAL BACKDROP */}
      <AnimatePresence>
        {showPaymentModal && activeBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPaymentModal(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-blue-500/10 z-10"
            >
              <div className="h-2 bg-gradient-to-r from-blue-600 via-[#0F62FE] to-cyan-500" />
              
              <div className="p-6 space-y-5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5.5 h-5.5 text-[#0F62FE]" />
                    <h4 className="text-lg font-bold font-display text-slate-950 dark:text-white">
                      GEEPY Secure Checkout
                    </h4>
                  </div>
                  <button 
                    onClick={() => setShowPaymentModal(false)}
                    className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                  >
                    ✕
                  </button>
                </div>

                {/* Sub-total summary banner */}
                <div className="bg-slate-50 dark:bg-slate-850 p-3 rounded-xl flex justify-between items-center text-xs border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-slate-500">Amount Due:</span>
                  <span className="font-mono text-base font-black text-slate-950 dark:text-white">₹{activeBooking.price}</span>
                </div>

                {/* Payment selectors */}
                <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                  <button
                    onClick={() => setPaymentMethod("UPI")}
                    className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${paymentMethod === "UPI" ? "bg-slate-950 text-white border-slate-950 dark:bg-blue-900" : "bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100"}`}
                  >
                    <span>⚡ UPI / QR</span>
                  </button>
                  <button
                    onClick={() => setPaymentMethod("Card")}
                    className={`py-2 px-3 rounded-xl border flex items-center justify-center gap-1.5 transition-all ${paymentMethod === "Card" ? "bg-slate-950 text-white border-slate-950 dark:bg-blue-900" : "bg-slate-50 text-slate-600 border-slate-150 hover:bg-slate-100"}`}
                  >
                    <span>💳 Card Payout</span>
                  </button>
                </div>

                {/* Processing and Success States */}
                {paymentSuccess ? (
                  <div className="text-center py-6 space-y-2">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-[#00C853] flex items-center justify-center mx-auto text-xl">
                      ✓
                    </div>
                    <h5 className="font-bold text-slate-950 dark:text-white">Payment Successful, Ji!</h5>
                    <p className="text-xs text-slate-400">Authenticating transaction with Central Bank...</p>
                  </div>
                ) : (
                  <form onSubmit={handleProcessPayment} className="space-y-4">
                    {paymentMethod === "UPI" ? (
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Enter Virtual Payment Address (VPA) *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. srinivas@okaxis"
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm outline-none focus:border-[#0F62FE] text-slate-950 dark:text-white"
                        />
                        <p className="text-[10px] text-slate-400 font-medium">Supports BHIM UPI, Google Pay, PhonePe, Paytm</p>
                      </div>
                    ) : (
                      <div className="space-y-3 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">16-Digit Card Number *</label>
                          <input
                            type="text"
                            required
                            maxLength={16}
                            placeholder="e.g. 4321 5678 9012 3456"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#0F62FE] text-slate-950 dark:text-white"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase">MM/YY Expiry *</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. 12/28"
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2.5 outline-none focus:border-[#0F62FE]"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase">3-Digit CVV *</label>
                            <input
                              type="password"
                              required
                              maxLength={3}
                              placeholder="e.g. •••"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-xl px-3 py-2.5 outline-none focus:border-[#0F62FE]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={paymentProcessing}
                      className="w-full bg-[#0F62FE] hover:bg-blue-700 disabled:bg-slate-400 text-white font-bold py-3 px-5 rounded-xl text-xs sm:text-sm shadow transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {paymentProcessing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Processing payment securely...</span>
                        </>
                      ) : (
                        `Pay Securely ₹${activeBooking.price}`
                      )}
                    </button>
                  </form>
                )}

                <div className="flex justify-center items-center gap-1.5 text-[9px] text-slate-400">
                  <ShieldAlert className="w-3.5 h-3.5 text-blue-500" />
                  <span>Compliant with RBI PCI-DSS Payment security standard.</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
