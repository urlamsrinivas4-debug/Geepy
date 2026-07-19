import { ServiceItem, Testimonial, FAQItem, BlogPost } from "./types";

export const SERVICES: ServiceItem[] = [
  {
    id: "ac-repair-split",
    title: "Split AC Deep Servicing",
    description: "Full power-jet cleaning of filters, coils, and outdoor condenser, complete gas check & temperature audit.",
    price: 499,
    rating: 4.9,
    reviewsCount: 2450,
    iconName: "Wind",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
    category: "ac",
    benefits: [
      "Power-jet technology (2x better dust removal)",
      "Reduces electricity bills by up to 25%",
      "Complete cooling gas leak audit included",
      "Complimentary spill-proof workspace coverage"
    ],
    duration: "45 mins"
  },
  {
    id: "ac-gas-charge",
    title: "AC Gas Charging & Leak Fix",
    description: "Thorough nitrogen pressure test, leak detection, copper pipe brazing, and 100% full R32/R410 gas recharge.",
    price: 2499,
    rating: 4.8,
    reviewsCount: 1890,
    iconName: "FlameKindling",
    image: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&q=80&w=800",
    category: "ac",
    benefits: [
      "30-day gas leakage money-back guarantee",
      "High-purity eco-friendly cooling gas",
      "Pre-servicing pressure testing with nitrogen",
      "Free general cleaning of indoor blower"
    ],
    duration: "90 mins"
  },
  {
    id: "plumb-leak",
    title: "Leakage Repair & Pipeline Fix",
    description: "High-precision acoustic leak detection, pipe replacements, bathroom tap fittings, and drainage troubleshooting.",
    price: 199,
    rating: 4.9,
    reviewsCount: 3220,
    iconName: "Droplet",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800",
    category: "plumbing",
    benefits: [
      "Certified premium PVC and copper plumbing parts",
      "No-spill, non-destructive repair methods",
      "Advanced acoustic pipeline leakage scanner",
      "Post-repair water flow and pressure testing"
    ],
    duration: "30 mins"
  },
  {
    id: "plumb-tank",
    title: "Water Tank Deep Cleaning",
    description: "6-stage high-pressure disinfection using non-toxic food-grade agents, vacuuming, and UV sterilization.",
    price: 1199,
    rating: 4.7,
    reviewsCount: 940,
    iconName: "ShieldCheck",
    image: "https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&q=80&w=800",
    category: "plumbing",
    benefits: [
      "6-stage comprehensive chemical-free sterilization",
      "High-pressure sludge extraction pump",
      "Antibacterial spray to prevent algae buildup",
      "UV irradiation chamber sterilization"
    ],
    duration: "60-90 mins"
  },
  {
    id: "elec-wiring",
    title: "Premium Electrical Safety Check",
    description: "Complete house diagnostics, short-circuit tracking, DB board fitting, load balancing, and switchboard replacements.",
    price: 299,
    rating: 4.9,
    reviewsCount: 4120,
    iconName: "Zap",
    image: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&q=80&w=800",
    category: "electrical",
    benefits: [
      "Technicians certified by Government Electrical Board",
      "Full digital insulation resistance checking",
      "Complimentary thermal camera panel scan",
      "Strict safety gear adherence & earth testing"
    ],
    duration: "40 mins"
  },
  {
    id: "elec-appliance",
    title: "Geyser & Appliance Servicing",
    description: "Thermostat calibration, anode replacement, scale clean-off, and wiring insulation audit for heating safety.",
    price: 499,
    rating: 4.8,
    reviewsCount: 1560,
    iconName: "Wrench",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800",
    category: "electrical",
    benefits: [
      "100% genuine element and thermostat spares",
      "Scaling check to double your hot water speed",
      "Comprehensive shock-hazard circuit check",
      "Instant heating speed diagnostics"
    ],
    duration: "60 mins"
  },
  {
    id: "smart-cctv",
    title: "AI CCTV Security System Setup",
    description: "Installation of high-definition smart cameras, motion triggers, remote smartphone monitoring, and DVR server set.",
    price: 999,
    rating: 4.9,
    reviewsCount: 810,
    iconName: "Eye",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800",
    category: "smarthome",
    benefits: [
      "Intrusion alarm and real-time mobile push setting",
      "Cable routing hidden perfectly behind panels",
      "Full configuration of night vision & AI sensors",
      "Free 3-month tech support and video cloud sync"
    ],
    duration: "120 mins"
  },
  {
    id: "smart-lock",
    title: "Biometric Smart Lock Integration",
    description: "Retrofitting modern fingerprint, PIN, and app-controlled smart lock systems onto standard wood/metal doors.",
    price: 1499,
    rating: 4.8,
    reviewsCount: 630,
    iconName: "Cpu",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    category: "smarthome",
    benefits: [
      "Laser-precision wood drilling & clean alignment",
      "Admin passcode setup and guest token generation",
      "Emergency physical key override validation",
      "12-month mechanical warranty guarantee"
    ],
    duration: "90 mins"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Vikram Malhotra",
    location: "Indiranagar, Bengaluru",
    rating: 5,
    comment: "Simply spectacular. My split AC was making noise and barely cooling. The Geepy technician, Ramesh, arrived exactly on time in a neat branded uniform, scanned the leakage using a thermal scanner, and fixed it. Rates are 30% cheaper than local agencies!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    verified: true,
    serviceUsed: "Split AC Deep Servicing"
  },
  {
    id: "t2",
    name: "Ananya Deshmukh",
    location: "Andheri West, Mumbai",
    rating: 5,
    comment: "I used their smart home automation service for biometric locks and security cameras. The technician was extremely knowledgeable, set up the Google Home connection, and explained how to grant remote access to our housemaid. Highly premium service!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    verified: true,
    serviceUsed: "Biometric Smart Lock"
  },
  {
    id: "t3",
    name: "Sanjay Singhal",
    location: "DLF Phase II, Gurugram",
    rating: 5,
    comment: "Amazing emergency service! At 9:00 PM, my switchboard short-circuited. I booked an electrician through Geepy. Amit arrived within 35 minutes and resolved the issue using proper insulated tools. Transparent billing is the best part.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    verified: true,
    serviceUsed: "Premium Electrical Check"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq1",
    question: "How are GEEPY technicians background-verified?",
    answer: "Every Geepy technician undergoes a strict 3-tier verification process: a comprehensive criminal record check, address verification through Aadhaar, and a standard technical competence test from government certified centers.",
    category: "Safety"
  },
  {
    id: "faq2",
    question: "Do you offer any warranty on spare parts and servicing?",
    answer: "Yes, GEEPY offers an industry-leading 30-day service warranty on all jobs. If any issue arises from our service within 30 days, we will re-service your home completely free of charge. Genuine spare parts carry manufacturer warranty.",
    category: "Pricing & Warranty"
  },
  {
    id: "faq3",
    question: "How fast can GEEPY technicians arrive in case of emergencies?",
    answer: "We support a 'Same Day Express Booking'. Under express bookings, the nearest certified Geepy technician is dispatched instantly, reaching your doorstep within 90 to 120 minutes of booking confirmation.",
    category: "Booking"
  },
  {
    id: "faq4",
    question: "Is the price calculated in advance, or will it increase at my doorstep?",
    answer: "Our pricing is 100% transparent and calculated upfront based on your exact issue. If additional spare parts are needed, the technician will show you the official retail pricing from our official catalog, keeping the billing fully honest.",
    category: "Pricing & Warranty"
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "5 Simple Ways to Cut Your AC Electricity Bill by 25% This Indian Summer",
    summary: "Discover quick hacks, temperature adjustments, and basic maintenance guidelines that keep your home freezing cold while slashing electricity costs.",
    content: "With summer temperatures breaking records across India, air conditioners are working overtime. In this article, our AC engineers share 5 expert tips: 1) Keep your AC at 24°C instead of 18°C—this saves up to 6% electricity per degree. 2) Clean your air filters once every two weeks. 3) Seal leaks using simple door draft blockers. 4) Utilize ceiling fans in tandem with the AC to spread cold air. 5) Ensure deep servicing once a season to maximize mechanical efficiency.",
    author: "Pradeep Joshi (Senior AC Consultant)",
    date: "July 12, 2026",
    category: "AC Maintenance",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "b2",
    title: "Understanding Home Electrical Earthing: Why Your Devices Give Mild Shocks",
    summary: "A breakdown of home grounding defects that lead to tingling sensations on laptop bodies and refrigerator doors, and how to verify electrical safety.",
    content: "If you feel a mild tingling shock when touching your metal toaster, metallic laptop casing, or geyser, your home grounding wire is likely loose. This detailed safety guide explains: How earthing wire routes leakage current safely into the ground; why Indian construction sometimes suffers from corroded copper earth rods; and step-by-step diagnostic procedures using standard multimeters to confirm earth-to-neutral voltage is under 2 Volts.",
    author: "Irshad Khan (Master Electrician)",
    date: "July 15, 2026",
    category: "Electrical Safety",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "b3",
    title: "Why Smart Lock Biometrics Are the Ultimate Security Upgrade for Indian Apartments",
    summary: "Compare standard safety padlocks to modern biometric lock systems, analyzing battery life, fingerprint scanner technology, and security logs.",
    content: "Modern residential apartments in cities like Bengaluru and Delhi NCR are replacing traditional key locks with smart biometric handles. This tech guide details how advanced smart locks utilize 3D semiconductor fingerprint scanners, provide unique dynamic OTP access tokens for home deliveries, send instant intrusion warning logs to your phone, and have reliable 12-month battery backups with emergency USB charging ports.",
    author: "Nisha Sen (Smart Automation Lead)",
    date: "July 18, 2026",
    category: "Smart Home",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600"
  }
];

export const INDIAN_CITIES = [
  "Bengaluru",
  "Delhi NCR",
  "Mumbai",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
  "Patna",
];
