import React, { useState } from "react";
import { Calculator, CheckCircle2, Sliders, Shield, BookOpen, Info, ArrowRight, Sparkles } from "lucide-react";
import { ServiceItem } from "../types";
import { SERVICES } from "../data";

interface PricingCalculatorProps {
  onOpenBooking: (service: ServiceItem) => void;
}

export default function PricingCalculator({ onOpenBooking }: PricingCalculatorProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const [quantity, setQuantity] = useState(1);
  const [useEcoMaterials, setUseEcoMaterials] = useState(false);
  const [expressService, setExpressService] = useState(false);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId) || SERVICES[0];

  // Pricing calculations
  const unitPrice = selectedService.price;
  const materialSurcharge = useEcoMaterials ? 150 : 0;
  const expressSurcharge = expressService ? 199 : 0;
  const baseCost = (unitPrice * quantity) + (materialSurcharge * quantity);
  const safetyCoverFee = 49;
  const subtotal = baseCost + safetyCoverFee + expressSurcharge;
  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;

  return (
    <section className="bg-gradient-to-b from-blue-50/50 to-white dark:from-slate-950 dark:to-slate-900 py-16 px-4 sm:px-6 md:px-8 transition-colors duration-300" id="pricing">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-[#0F62FE] dark:text-blue-400 bg-blue-100/60 dark:bg-blue-900/40 px-3 py-1 rounded-full uppercase">
            Transparent Estimates
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white mt-3">
            Interactive Cost Calculator
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Calculate precise doorstep estimates for your home services. No hidden costs, 100% upfront flat quotes with GST breakdowns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Controls column Left (7/12 cols) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-100 dark:border-slate-700/80 shadow-md flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Sliders className="w-5 h-5 text-[#0F62FE]" />
                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white">Configure Your Order</h3>
              </div>

              {/* 1. Select Service Category dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                  1. Select GEEPY Service Model
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => {
                    setSelectedServiceId(e.target.value);
                    setQuantity(1);
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-semibold outline-none focus:border-[#0F62FE] dark:focus:border-blue-500 transition-all text-slate-800 dark:text-slate-200"
                  id="calc-service-select"
                >
                  {SERVICES.map(srv => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title} (Base: ₹{srv.price})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1">
                  <Info className="w-3 h-3 text-[#FFB300]" />
                  Includes {selectedService.duration} inspection, diagnostic tools, and warranty.
                </p>
              </div>

              {/* 2. Quantity slider / control */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                    2. Quantity (Number of Units / Items)
                  </label>
                  <span className="text-sm font-mono font-bold text-[#0F62FE] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded">
                    {quantity} {quantity === 1 ? "Unit" : "Units"}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold transition-all"
                    type="button"
                    id="calc-qty-minus"
                  >
                    -
                  </button>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-[#0F62FE]"
                    id="calc-qty-range"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(10, quantity + 1))}
                    className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold transition-all"
                    type="button"
                    id="calc-qty-plus"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* 3. Add-ons Toggles */}
              <div className="space-y-3.5 pt-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  3. Premium Add-On Bundles
                </label>

                {/* Eco option */}
                <div 
                  onClick={() => setUseEcoMaterials(!useEcoMaterials)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl cursor-pointer border transition-all ${
                    useEcoMaterials 
                      ? 'border-[#00C853] bg-emerald-50/10 dark:border-emerald-500/50' 
                      : 'border-slate-100 dark:border-slate-700/80 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={useEcoMaterials}
                      onChange={() => {}} // handled by click
                      className="w-4.5 h-4.5 rounded border-slate-300 text-[#00C853] focus:ring-[#00C853] mt-0.5"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                        Eco-Friendly Certified Spares <span className="text-[9px] font-mono font-bold bg-[#00C853]/15 text-[#00C853] px-1.5 py-0.5 rounded uppercase">Green Tech</span>
                      </p>
                      <p className="text-[11px] text-slate-500">Biodegradable sanitization fluids, copper piping and Lead-free solders (+₹150/unit)</p>
                    </div>
                  </div>
                </div>

                {/* Express 2-hour delivery */}
                <div 
                  onClick={() => setExpressService(!expressService)}
                  className={`flex items-center justify-between p-3.5 rounded-2xl cursor-pointer border transition-all ${
                    expressService 
                      ? 'border-[#FFB300] bg-amber-50/10 dark:border-amber-500/50' 
                      : 'border-slate-100 dark:border-slate-700/80 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={expressService}
                      onChange={() => {}} // handled by click
                      className="w-4.5 h-4.5 rounded border-slate-300 text-[#FFB300] focus:ring-[#FFB300] mt-0.5"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                        Express Same-Day Dispatch <span className="text-[9px] font-mono font-bold bg-[#FFB300]/15 text-[#FFB300] px-1.5 py-0.5 rounded uppercase">⚡ 2 Hours</span>
                      </p>
                      <p className="text-[11px] text-slate-500">Guarantees nearest top-tier (4.9★) Geepy specialist reaches within 120 minutes (+₹199 flat)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-500/10 rounded-2xl p-4 mt-6 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-400">
              <Shield className="w-5 h-5 text-[#0F62FE] shrink-0" />
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200">The Geepy Transparent Price Shield:</span>
                <p className="mt-0.5">If the doorstep diagnosis reveals no repairs are needed, pay just ₹149 inspection flat fee. Warranty for 30 days is automatically logged.</p>
              </div>
            </div>
          </div>

          {/* Bill summary Column Right (5/12 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#0F62FE]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-[#FFB300]" />
                  <span className="font-bold font-display text-base">Cost Breakdown</span>
                </div>
                <span className="text-[10px] font-mono bg-blue-500/25 border border-blue-500/30 px-2 py-0.5 rounded">
                  GST INVOICE
                </span>
              </div>

              <div className="space-y-3.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>{selectedService.title} ({quantity}x)</span>
                  <span className="font-mono text-white">₹{unitPrice * quantity}</span>
                </div>
                {useEcoMaterials && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Eco-friendly premium parts ({quantity}x)</span>
                    <span className="font-mono">+₹{materialSurcharge * quantity}</span>
                  </div>
                )}
                {expressService && (
                  <div className="flex justify-between text-amber-400">
                    <span>Express same-day speed (Flat)</span>
                    <span className="font-mono">+₹199</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Doorstep safety & sanitization kit</span>
                  <span className="font-mono text-white">₹49</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Surtax & GST (18% Govt standard)</span>
                  <span className="font-mono text-white">₹{gst}</span>
                </div>
              </div>

              {/* Grand Total Price Box */}
              <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
                <p className="text-slate-400 text-xs">Total Doorstep Bill Estimate</p>
                <div className="text-4xl font-extrabold font-display text-white mt-1">
                  ₹{grandTotal}
                </div>
                <div className="text-[10px] text-slate-400 mt-2 flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00C853] animate-ping" />
                  <span>Doorstep Payment Accepted (UPI, Cards, Cash)</span>
                </div>
              </div>
            </div>

            {/* Book Now trigger */}
            <div className="relative z-10 mt-8 space-y-4">
              <button
                onClick={() => {
                  const customizedSrv: ServiceItem = {
                    ...selectedService,
                    price: grandTotal, // Pass computed price to booking
                    title: `${selectedService.title} (Qty: ${quantity}${useEcoMaterials ? ', Eco' : ''}${expressService ? ', Express' : ''})`,
                  };
                  onOpenBooking(customizedSrv);
                }}
                className="w-full bg-[#0F62FE] hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-200 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                id="calc-book-now"
              >
                <span>Book This Custom Estimate</span>
                <ArrowRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <span className="bg-[#00C853] w-1.5 h-1.5 rounded-full" />
                <span>Includes Geepy 30-Day Money-Back Warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
